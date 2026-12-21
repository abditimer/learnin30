import { picker } from './tools.js'
import { addBrief, addRoutes } from './brief.js'
import edition from './edition.js'
import { plateHTML } from './plates.js'
import './paper.js'

// Refresh a restored book when the reader changed tools on the Info page.
window.addEventListener('pageshow', event => {
  const savedTool = localStorage.getItem('2027/tool')
  if (event.persisted && savedTool && savedTool !== picker.value) {
    picker.value = savedTool
    picker.dispatchEvent(new Event('change'))
  }
})

const tracks = {
  user: {
    outcome: 'Try AI at work or at home: shape a pitch, plan a busy week or bring a sketch to life. No coding, 5–15 minutes a day.'
  },
  builder: {
    outcome: 'A daily stretch for developers. I’ll bring the challenge; choose your own stack and build with me. 20–45 minutes a day.'
  },
  rogue: {
    outcome: 'An unexpected AI find every day. Watch a clip or open a story and see for yourself. About a minute a day.'
  },
  researcher: {
    outcome: 'One paper a day. Read with me: a new result or the paper that started the debate.'
  }
}

const trackNames = { user: 'an Everyday user', builder: 'a Builder', researcher: 'a Researcher', rogue: 'a Rogue' }
const chapters = document.querySelector('#chapters')
const margin = document.querySelector('.margin')
const buttons = document.querySelectorAll('[data-mode]')
const legacy = location.hash.match(/^#(user|builder|researcher|rogue|rouge)(?:\/(\d\d))?$/)
const saved = legacy?.[1] || localStorage.getItem('2027/mode')
const normalized = saved === 'rouge' ? 'rogue' : saved
let mode = Object.hasOwn(tracks, normalized) ? normalized : 'user'

// The four figures on the cover choose a track exactly as the header buttons do,
// so the header's track buttons step aside while the cover is showing.
const stage = document.querySelector('.stage')
for (const pick of stage.querySelectorAll('[data-pick]')) {
  pick.onclick = () => document.querySelector('[data-mode=' + pick.dataset.pick + ']').click()
}

for (const id of Object.keys(edition.lessons).sort()) {
  const lesson = edition.lessons[id]
  const article = document.createElement('article')
  article.id = 'day-' + id
  article.dataset.day = id
  article.dataset.fold = Number(id) % 2 ? 'h' : 'v'
  article.innerHTML = `<p class="day">Day ${id}</p><h2></h2>
    ${plateHTML(id)}
    <div class="project" hidden></div>
    <div class="lesson"></div>
    <div class="discussion"></div>
    <button class="complete"></button>
    <nav class="pager" aria-label="Other days"></nav>`
  chapters.append(article)

  article.querySelector('.complete').onclick = () => {
    const key = progressKey(id)
    localStorage.setItem(key, savedProgress(id) === 'yes' ? 'no' : 'yes')
    showProgress(article)
  }
}

// Keep every released chapter reachable and hint at the rest of January.
const chapterLinks = [margin.firstElementChild]
let gap = false
for (let day = 1; day <= 31; day++) {
  const id = String(day).padStart(2, '0')
  const lesson = edition.lessons[id]
  if (!lesson && day > 5 && day < 31) {
    if (!gap) {
      const dots = document.createElement('span')
      dots.textContent = '…'
      dots.setAttribute('aria-hidden', 'true')
      margin.append(dots)
    }
    gap = true
    continue
  }
  gap = false
  const item = document.createElement(lesson ? 'a' : 'span')
  item.className = 'number'
  item.textContent = day
  if (lesson) {
    item.href = '#day-' + id
    item.setAttribute('aria-label', 'Day ' + day + ' · ' + lesson.title)
    chapterLinks.push(item)
  } else {
    item.setAttribute('aria-disabled', 'true')
    item.setAttribute('aria-label', 'Day ' + day + ', coming soon')
  }
  margin.append(item)
}

const first = chapters.firstElementChild
if (first) {
  const start = document.querySelector('.down')
  start.hidden = false
  start.href = '#' + first.id
  start.dataset.day = first.dataset.day
} else {
  document.querySelector('.launch').hidden = false
}

function progressKey(id) {
  return '2027/' + mode + '/' + id
}

function savedProgress(id) {
  const value = localStorage.getItem(progressKey(id))
  if (value !== null || mode !== 'rogue') return value
  return localStorage.getItem('2027/rouge/' + id)
}

function showProgress(article) {
  const complete = savedProgress(article.dataset.day) === 'yes'
  const button = article.querySelector('.complete')
  button.textContent = complete ? '✓ Done' : 'Mark as done'
  button.setAttribute('aria-label', complete ? 'Done. Press to undo' : 'Mark day as done')
  button.setAttribute('aria-pressed', String(complete))
}

// Tool and budget live in one panel (#setup), opened from each project's setup line.
const dock = document.querySelector('.dock')

// Demos are self-contained downloads. While embedded, follow the book’s
// preferences and grow with editable content instead of trapping scroll.
function syncDemo(frame) {
  const root = frame.contentDocument?.documentElement
  if (!root) return
  root.dataset.theme = document.documentElement.dataset.theme || 'paper'
  root.dataset.motion = document.documentElement.dataset.motion
}
new MutationObserver(() => chapters.querySelectorAll('iframe.playground').forEach(syncDemo))
  .observe(document.documentElement, {attributes:true, attributeFilter:['data-theme','data-motion']})

function connectDemo(frame) {
  let size
  frame.addEventListener('load', () => {
    size?.disconnect()
    const body = frame.contentDocument?.body
    if (!body) return
    syncDemo(frame)
    function resize() {
      const height = Math.ceil(body.getBoundingClientRect().height)
      if (height) frame.style.height = height + 'px'
    }
    resize()
    size = new ResizeObserver(resize)
    size.observe(body)
  })
}

function openProject(project, id, lesson) {
  project.innerHTML = lesson.opening
  if (project.firstElementChild?.textContent.trim() !== 'The idea') {
    project.insertAdjacentHTML('afterbegin', '<h3>The idea</h3><p></p>')
    project.firstElementChild.nextElementSibling.textContent = lesson.guide.summary
  }
  project.querySelector(':scope > p')?.classList.add('takeaway')
  const lab = project.querySelector(':scope > .experiment')
  const heading = document.createElement('h3')
  heading.textContent = 'Today’s project'
  const budget = document.createElement('p')
  budget.className = 'budget-tip'
  budget.innerHTML = '<span></span> <button type="button" popovertarget="setup">Change</button>'
  project.insertBefore(heading, lab)
  project.insertBefore(budget, lab)
  for (const frame of project.querySelectorAll('iframe.playground')) connectDemo(frame)
  addRoutes(project, id, lesson.guide)
  if (lesson.interactive) import('./' + id + '/experiment.js')
}

function displayMode() {
  localStorage.setItem('2027/mode', mode)
  const projectMode = mode === 'user' || mode === 'builder'
  if (!projectMode && dock.matches(':popover-open')) dock.hidePopover()
  const track = tracks[mode]
  document.querySelector('.outcome').textContent = track.outcome
  stage.dataset.track = mode
  for (const pick of stage.querySelectorAll('[data-pick]')) {
    pick.setAttribute('aria-pressed', String(pick.dataset.pick === mode))
  }
  const start = document.querySelector('.down')
  if (start.dataset.day) start.textContent = 'Day ' + Number(start.dataset.day) + ' as ' + trackNames[mode] + '  →'
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode))
  }
  for (const article of chapters.children) {
    const content = article.querySelector('.lesson')
    const id = article.dataset.day
    const lesson = edition.lessons[id]
    const fragment = lesson[mode]
    const project = article.querySelector('.project')
    if (!projectMode && !project.hidden) {
      for (const frame of project.querySelectorAll('iframe.playground')) {
        frame.contentDocument?.dispatchEvent(new Event('projecthidden'))
      }
    }
    project.hidden = !projectMode
    if (projectMode && !project.hasChildNodes()) {
      openProject(project, id, lesson)
    }
    content.innerHTML = fragment ?? '<p>Rogue is unavailable for this day. Choose another track above to continue.</p>'
    project.querySelector('[data-challenge]')?.remove()
    const challenge = content.querySelector('[data-challenge]')
    if (mode === 'builder' && challenge) project.prepend(challenge)
    const heading = content.querySelector('h3')
    const title = projectMode ? lesson.title : heading?.textContent || 'Rogue'
    if (!projectMode) heading?.remove()
    article.querySelector('h2').textContent = title
    margin.querySelector(`[href="#day-${id}"]`).setAttribute('aria-label', 'Day ' + Number(id) + ' · ' + title)
    const discussion = article.querySelector('.discussion')
    discussion.hidden = !fragment
    const complete = article.querySelector('.complete')
    if (fragment) addBrief(discussion, id, title, projectMode ? lesson.guide : {
      summary: title + ' — ' + content.querySelector('a').href,
      challenge: 'What stood out to you?'
    }, !edition.preview, projectMode)
    if (fragment) discussion.querySelector('.copy-options').append(complete)
    complete.hidden = !fragment
    showProgress(article)
  }
  fillPagers()
  showBudget(false)
  document.dispatchEvent(new Event("modechange"))
}

// Each day ends with links to its neighbours, named by the current track's titles.
function fillPagers() {
  const days = Array.from(chapters.children)
  days.forEach((article, i) => {
    const pager = article.querySelector('.pager')
    pager.replaceChildren()
    for (const [other, rel, arrow] of [[days[i - 1], 'prev', '←'], [days[i + 1], 'next', '→']]) {
      if (!other) { pager.append(document.createElement('span')); continue }
      const link = document.createElement('a')
      link.href = '#' + other.id
      link.rel = rel
      link.innerHTML = '<small></small><span></span>'
      link.firstChild.textContent = (rel === 'prev' ? arrow + ' ' : '') + 'Day ' + Number(other.dataset.day) + (rel === 'next' ? ' ' + arrow : '')
      // Read before paper.js re-splits the titles on modechange, while they are still plain text.
      link.lastChild.textContent = other.querySelector('h2').textContent
      pager.append(link)
    }
  })
}

// One day at a time: #day-07 shows Day 7 on its own; anything else shows the cover.
const cover = document.querySelector('.cover')
let view = null
function showView(focus) {
  const target = /^#day-\d\d$/.test(location.hash) ? document.getElementById(location.hash.slice(1)) : null
  view = target?.parentElement === chapters ? target : null
  cover.hidden = Boolean(view)
  for (const article of chapters.children) article.hidden = article !== view
  document.body.classList.toggle('on-cover', !view)
  scrollTo({top:0, behavior:'instant'})
  if (focus && view) {
    const title = view.querySelector('h2')
    title.tabIndex = -1
    title.focus({preventScroll:true})
  }
  updateMargin()
}

let active
function updateMargin() {
  const link = view ? chapterLinks.find(item => item.hash === '#' + view.id) : chapterLinks[0]
  if (active === link) return
  active?.removeAttribute('aria-current')
  active = link
  active.setAttribute('aria-current', 'location')
  document.querySelector('[data-info]').href = 'tools.html' + (active.hash === '#intro' ? '' : active.hash)
  margin.scrollTop = active.offsetTop - margin.clientHeight / 2
  margin.scrollLeft = active.offsetLeft - margin.clientWidth / 2
}

for (const button of buttons) {
  button.onclick = () => {
    if (button.dataset.mode === mode) return
    // The day's text changes with the track, so start again from its title.
    const reading = view && scrollY > view.querySelector('h2').offsetTop
    mode = button.dataset.mode
    displayMode()
    if (reading) scrollTo({top:0, behavior:'instant'})
  }
}

const budgets = [
  ['Low', '£', 'Try one example with a free tool.'],
  ['Medium', '££', 'Change one input and compare two runs.'],
  ['High', '£££££', 'Set a spending limit, then test five examples across two models.']
]
const slider = document.querySelector('#budget')
slider.value = localStorage.getItem('2027/budget') ?? '0'
function showBudget(animate) {
  const [level, signs, tip] = budgets[slider.valueAsNumber]
  localStorage.setItem('2027/budget', slider.value)
  slider.setAttribute('aria-valuetext', level)
  slider.parentElement.style.setProperty('--stop', slider.value)
  document.querySelector('.level').textContent = level
  document.querySelector('#budget-note').textContent = tip
  const pounds = document.querySelector('.pounds')
  pounds.replaceChildren()
  for (const sign of signs + (level === 'High' ? '🔥' : '')) {
    const glyph = document.createElement('span')
    glyph.textContent = sign
    if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      glyph.style.animation = 'pop 340ms ' + pounds.childElementCount * 40 + 'ms both'
    }
    pounds.append(glyph)
  }
  for (const note of chapters.querySelectorAll('.budget-tip span')) {
    note.textContent = 'Using ' + picker.value + ' · ' + level + ' compute. ' + tip
  }
}
slider.oninput = () => showBudget(true)
picker.addEventListener('change', () => showBudget(false))
displayMode()
if (legacy) history.replaceState(null, '', '#day-' + (legacy[2] || '01'))
history.scrollRestoration = 'manual'
showView(false)
window.addEventListener('hashchange', () => showView(true))
