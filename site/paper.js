// Paper-cut motion for headings, passages and plates.
// CSS does the folding (see "Paper-cut" in style.css); this file only splits
// text into words and writes scroll progress (--p) and parallax (--par).
// Every word stays in the document, so reduced motion simply shows them all.

const root = document.documentElement
const reduceQuery = matchMedia('(prefers-reduced-motion: reduce)')
const read = key => { try { return localStorage.getItem(key) } catch { return null } }
const write = (key, value) => { try { localStorage.setItem(key, value) } catch { /* private mode */ } }
const clamp = value => Math.min(1, Math.max(0, value))

// Only the big titles fold open (cover, day titles, guide page title); section headings stay flat.
// The idea paragraph deepens word by word; plates build up.
const CUT = '.cover h1, article h2, .guide h1'
const READ = '.takeaway'

function applyPrefs() {
  if (read('2027/theme') === 'night') root.dataset.theme = 'night'
  else root.removeAttribute('data-theme')
  root.dataset.motion = reduceQuery.matches || read('2027/motion') === 'reduce' ? 'reduce' : 'full'
}
applyPrefs()
const reduced = () => root.dataset.motion === 'reduce'

// Wrap each word. The top half stays real text; the bottom half is a clipped, hidden copy.
function split(el, fold) {
  if (fold && /^H[1-6]$/.test(el.tagName)) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim())
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) nodes.push(walker.currentNode)
  let index = 0
  for (const node of nodes) {
    const pieces = fragment => {
      for (const part of node.nodeValue.split(/(\s+)/)) {
        if (!part) continue
        if (/^\s+$/.test(part)) { fragment.append(part); continue }
        const word = document.createElement('span')
        word.className = fold ? 'cw' : 'rw'
        word.style.setProperty('--i', index)
        word.style.setProperty('--r', (Math.sin(index * 12.9898 + part.length * 4.1) ).toFixed(2))
        index++
        const top = document.createElement('span')
        top.className = 't'
        top.textContent = part
        word.append(top)
        if (fold) {
          const bottom = document.createElement('span')
          bottom.className = 'b'
          bottom.textContent = part
          bottom.setAttribute('aria-hidden', 'true')
          word.append(bottom)
        }
        fragment.append(word)
      }
      return fragment
    }
    node.replaceWith(pieces(document.createDocumentFragment()))
  }
  el.style.setProperty('--n', index)
}

// ---- scroll-linked progress -------------------------------------------------
const live = new Set()
const kinds = new WeakMap()
const seen = new WeakMap()

function measure(el, vh, maxScroll) {
  const rect = el.getBoundingClientRect()
  const kind = kinds.get(el)
  const [from, to] = kind === 'plate' ? [.98, .42] : kind === 'read' ? [.9, .45] : [.94, .66]
  // Near the end of the page the element cannot rise any further: finish where it can.
  const topAtEnd = rect.top + scrollY - maxScroll
  const end = Math.max(vh * to, topAtEnd)
  const start = end + vh * (from - to)
  const p = rect.height || rect.width ? clamp((start - rect.top) / (start - end)) : 1
  const par = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2)))
  return [p, par]
}

function apply(el, vh, maxScroll) {
  const [p, par] = measure(el, vh, maxScroll)
  const key = p.toFixed(3) + par.toFixed(2)
  if (seen.get(el) === key) return
  seen.set(el, key)
  const kind = kinds.get(el)
  if (kind === 'read') el.style.setProperty('--p', p.toFixed(3))
  if (kind === 'plate') el.style.setProperty('--par', par.toFixed(2))
}

let queued = false
function update() {
  queued = false
  const vh = innerHeight
  const maxScroll = root.scrollHeight - vh
  for (const el of live) apply(el, vh, maxScroll)
}
function schedule() {
  if (queued) return
  queued = true
  requestAnimationFrame(update)
}

const watcher = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) live.add(entry.target)
    else {
      live.delete(entry.target)
      apply(entry.target, innerHeight, root.scrollHeight - innerHeight)
    }
  }
  schedule()
}, { rootMargin: '60% 0px 60% 0px' })

// Headings and plates play once, when they arrive. Anything already above the fold, or
// already shown before a re-render, is simply finished.
function play(el) {
  el.dataset.shown = '1'
  if (reduced()) { el.style.setProperty('--p', 1); return }
  const words = Number(el.style.getPropertyValue('--n')) || 1
  const total = kinds.get(el) === 'plate' ? 1900 : Math.min(2400, 650 + words * 110)
  const t0 = performance.now()
  const tick = now => {
    const p = clamp((now - t0) / total)
    el.style.setProperty('--p', p.toFixed(3))
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

const arrive = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const el = entry.target
    if (entry.isIntersecting) { arrive.unobserve(el); play(el) }
    else if (entry.boundingClientRect.bottom < 0) {
      arrive.unobserve(el)
      el.dataset.shown = '1'
      el.style.setProperty('--p', 1)
    }
  }
}, { rootMargin: '0px 0px -12% 0px' })

function track(el, kind) {
  if (kinds.has(el)) return
  kinds.set(el, kind)
  if (kind !== 'read') {
    if (el.dataset.shown || reduced()) el.style.setProperty('--p', 1)
    else { el.style.setProperty('--p', 0); arrive.observe(el) }
  }
  if (kind !== 'cut') {
    apply(el, innerHeight, root.scrollHeight - innerHeight)
    watcher.observe(el)
  }
}

// ---- entrances for blocks (data-reveal) -------------------------------------
const reveal = new IntersectionObserver(entries => {
  let order = 0
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    entry.target.style.setProperty('--delay', Math.min(order++, 5) * 95 + 'ms')
    entry.target.classList.add('in')
    reveal.unobserve(entry.target)
  }
}, { rootMargin: '0px 0px -8% 0px' })

function markReveal(scope) {
  const blocks = scope.querySelectorAll('article > .day, article .project > :not(h3), article .lesson > :not(h3), article .discussion, .guide section > :not(h1):not(h2)')
  for (const block of blocks) {
    if (block.hasAttribute('data-reveal')) continue
    block.setAttribute('data-reveal', '')
    reveal.observe(block)
  }
}

// ---- cover title plays once on load -----------------------------------------
function intro(el) {
  if (el.dataset.intro) return
  el.dataset.intro = '1'
  if (reduced()) { el.style.setProperty('--p', 1); return }
  el.style.setProperty('--p', 0)
  const begin = () => {
    const t0 = performance.now()
    const tick = now => {
      const p = clamp((now - t0) / 1700)
      el.style.setProperty('--p', p.toFixed(3))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }
  Promise.race([document.fonts.ready, new Promise(done => setTimeout(done, 500))]).then(begin)
}

export function refresh() {
  for (const el of document.querySelectorAll(CUT)) {
    if (el.querySelector('.cw')) continue
    split(el, true)
    el.classList.add('cut')
    if (el.matches('.cover h1')) intro(el)
    else track(el, 'cut')
  }
  for (const el of document.querySelectorAll(READ)) {
    if (el.querySelector('.rw')) continue
    split(el, false)
    el.classList.add('read')
    track(el, 'read')
  }
  for (const el of document.querySelectorAll('.plate:not([data-ready])')) {
    el.dataset.ready = ''
    const numeral = el.querySelector('.numeral')
    if (numeral) { split(numeral, true); numeral.classList.add('cut') }
    track(el, 'plate')
    const frame = el.querySelector('.frame')
    frame.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || reduced()) return
      const box = frame.getBoundingClientRect()
      el.style.setProperty('--mx', ((event.clientX - box.left) / box.width * 2 - 1).toFixed(2))
      el.style.setProperty('--my', ((event.clientY - box.top) / box.height * 2 - 1).toFixed(2))
    })
    frame.addEventListener('pointerleave', () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0) })
  }
  markReveal(document)
  schedule()
}

// ---- reader preferences: night edition and reduced motion -------------------
const MOON = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>'
const SUN = '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>'

function addControls() {
  const header = document.querySelector('header')
  if (header && !header.querySelector('.theme-toggle')) {
    const toggle = document.createElement('button')
    toggle.type = 'button'
    toggle.className = 'theme-toggle'
    toggle.dataset.pref = 'theme'
    header.append(toggle)
  }
  const host = document.querySelector('footer') || document.querySelector('main')
  if (host && !host.querySelector('.prefs')) {
    const bar = document.createElement('div')
    bar.className = 'prefs'
    bar.innerHTML = '<button type="button" data-pref="theme"></button><button type="button" data-pref="motion"></button>'
    host.append(bar)
  }
  const themeButtons = document.querySelectorAll('[data-pref="theme"]')
  const motion = document.querySelector('[data-pref="motion"]')
  const sync = () => {
    const night = root.dataset.theme === 'night'
    for (const btn of themeButtons) {
      if (btn.classList.contains('theme-toggle')) {
        btn.innerHTML = (night ? SUN : MOON) + `<span class="theme-label">${night ? 'Light' : 'Dark'}</span>`
        btn.setAttribute('aria-label', night ? 'Switch to light mode' : 'Switch to dark mode')
      } else {
        btn.textContent = night ? 'Night edition' : 'Paper edition'
      }
      btn.setAttribute('aria-pressed', String(night))
    }
    if (motion) {
      motion.textContent = reduced() ? 'Motion reduced' : 'Reduce motion'
      motion.setAttribute('aria-pressed', String(reduced()))
      motion.disabled = reduceQuery.matches
      motion.title = reduceQuery.matches ? 'Your system already asks for reduced motion' : ''
    }
  }
  for (const btn of themeButtons) {
    btn.onclick = () => {
      write('2027/theme', root.dataset.theme === 'night' ? 'paper' : 'night')
      applyPrefs()
      sync()
      document.dispatchEvent(new Event('themechange'))
    }
  }
  if (motion) {
    motion.onclick = () => {
      write('2027/motion', reduced() ? 'full' : 'reduce')
      applyPrefs()
      sync()
      document.dispatchEvent(new Event('motionchange'))
    }
  }
  reduceQuery.addEventListener('change', () => { applyPrefs(); sync() })
  sync()
}

addEventListener('scroll', schedule, { passive: true })
addEventListener('resize', schedule)
document.addEventListener('modechange', refresh)
document.addEventListener('DOMContentLoaded', () => { addControls(); refresh() })
if (document.readyState !== 'loading') { addControls(); refresh() }
