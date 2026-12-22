import { picker } from './tools.js'
import { addBrief, addRoutes, copyText } from './brief.js'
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
  builder: {
    outcome: 'Build with me. I’ll tackle the same challenge each day. Choose a token budget and bring your AI. A single HTML file counts.'
  },
  discover: {
    outcome: 'Each day I’ll share one surprising use of AI. Take a minute to watch a demo or read the story behind it.'
  },
  researcher: {
    outcome: 'Read a paper with me each day. I’ll share why I picked it, from new results to the work that started a debate.'
  }
}

const trackNames = { builder: 'Builder', researcher: 'Researcher', discover: 'Discover' }
const chapters = document.querySelector('#chapters')
const margin = document.querySelector('.margin')
const buttons = document.querySelectorAll('[data-mode]')
const legacy = location.hash.match(/^#(user|builder|researcher|discover|rogue|rouge)(?:\/(\d\d))?$/)
const saved = legacy?.[1] || localStorage.getItem('2027/mode')
const normalized = ['rogue', 'rouge'].includes(saved) ? 'discover' : saved
let mode = Object.hasOwn(tracks, normalized) ? normalized : 'builder'

// The three figures on the cover choose a track exactly as the header buttons do,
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
    <section class="tldr" hidden><h3></h3><p></p></section>
    ${plateHTML(id)}
    <div class="project" hidden></div>
    <div class="lesson"></div>
    <div class="discussion"></div>
    <button class="complete"></button>`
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
  return '2027/' + (mode === 'builder' ? 'project' : mode) + '/' + id
}

function savedProgress(id) {
  const value = localStorage.getItem(progressKey(id))
  if (value !== null) return value
  // An explicit undo in the merged track takes priority over either old mark.
  if (mode === 'builder') {
    return ['user', 'builder'].some(key => localStorage.getItem('2027/' + key + '/' + id) === 'yes') ? 'yes' : 'no'
  }
  if (mode !== 'discover') return null
  return localStorage.getItem('2027/rogue/' + id) ?? localStorage.getItem('2027/rouge/' + id)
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
      if (!height || frame.style.height === height + 'px') return
      // A first visit from a reading track loads earlier demos after the jump.
      // Keep the same place if the browser hasn't anchored it automatically.
      const anchor = frame.getBoundingClientRect().bottom <= 0
        ? chapters.children[readingPosition() - 1] : null
      const before = anchor?.getBoundingClientRect().top
      frame.style.height = height + 'px'
      if (anchor) {
        const delta = anchor.getBoundingClientRect().top - before
        if (delta) scrollBy({top:delta, behavior:'instant'})
      }
    }
    resize()
    size = new ResizeObserver(resize)
    size.observe(body)
  })
}

function openProject(project, id, lesson) {
  const { guide } = lesson
  if (id === '31') {
    const brief = document.createElement('p')
    brief.textContent = guide.challenge
    project.append(brief)
  } else {
    project.innerHTML = `
      <div class="assignment">
        <div class="budget-tip"><span></span><button type="button" popovertarget="setup">Change</button></div>
        <p class="prompt"></p>
        <button class="action copy-prompt" type="button">Copy prompt</button>
        <small role="status"></small>
        <textarea readonly hidden aria-label="Prompt to copy"></textarea>
        <p class="check"><strong>Try it</strong> <span></span></p>
      </div>`
    project.querySelector('.check span').textContent = guide.test || 'Change one input, check the result and save your version.'
  }
  if (lesson.opening.trim()) {
    const example = document.createElement('details')
    example.className = 'example'
    example.innerHTML = '<summary>Explore a worked example</summary>' + lesson.opening
    example.querySelector(':scope > p')?.classList.add('takeaway')
    if (guide.scopes && id !== '31') {
      const walkthrough = document.createElement('div')
      walkthrough.className = 'lesson'
      walkthrough.innerHTML = lesson.builder
      example.append(walkthrough)
    }
    example.ontoggle = () => {
      if (!example.open) {
        for (const frame of example.querySelectorAll('iframe.playground')) {
          frame.contentDocument?.dispatchEvent(new Event('projecthidden'))
        }
      }
    }
    project.append(example)
  }
  addRoutes(project, id, guide)
  for (const frame of project.querySelectorAll('iframe.playground')) connectDemo(frame)
  if (lesson.interactive) import('./' + id + '/experiment.js')
}

function displayMode() {
  localStorage.setItem('2027/mode', mode)
  const projectMode = mode === 'builder'
  if (!projectMode && dock.matches(':popover-open')) dock.hidePopover()
  const track = tracks[mode]
  document.querySelector('.outcome').textContent = track.outcome
  stage.dataset.track = mode
  for (const pick of stage.querySelectorAll('[data-pick]')) {
    pick.setAttribute('aria-pressed', String(pick.dataset.pick === mode))
  }
  const start = document.querySelector('.down')
  if (start.dataset.day) start.textContent = 'Day ' + Number(start.dataset.day) + ' · ' + trackNames[mode] + '  →'
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode))
  }
  for (const article of chapters.children) {
    const content = article.querySelector(':scope > .lesson')
    const id = article.dataset.day
    const lesson = edition.lessons[id]
    const fragment = lesson[mode]
    const project = article.querySelector('.project')
    if (!projectMode && !project.hidden) {
      for (const frame of project.querySelectorAll('iframe.playground')) {
        frame.contentDocument?.dispatchEvent(new Event('projecthidden'))
      }
    }
    const tldr = article.querySelector('.tldr')
    tldr.hidden = !projectMode
    tldr.querySelector('h3').textContent = id === '31' ? 'The showcase' : 'Today’s challenge'
    tldr.querySelector('p').textContent = projectMode ? lesson.guide.summary : ''
    project.hidden = !projectMode
    if (projectMode && !project.hasChildNodes()) {
      openProject(project, id, lesson)
    }
    content.hidden = projectMode && !!project.querySelector('.example > .lesson')
    content.innerHTML = content.hidden ? '' : fragment ?? '<p>Discover is unavailable for this day. Choose another track above to continue.</p>'
    const heading = content.querySelector('h3')
    const title = projectMode ? lesson.title : heading?.textContent || 'Discover'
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
  showBudget()
  document.dispatchEvent(new Event("modechange"))
}

// The book is one continuous scroll. Read the chapter crossing the upper third
// of the page, counting a short final chapter once the page can go no further.
const cover = document.querySelector('.cover')
function readingPosition() {
  if (chapters.children.length && scrollY + innerHeight >= document.documentElement.scrollHeight - 1) {
    return chapters.children.length
  }
  let index = 0
  for (const article of chapters.children) {
    if (article.getBoundingClientRect().top > innerHeight / 3) break
    index++
  }
  return index
}

let active
function updateMargin() {
  const position = readingPosition()
  // The cover offers the track choice itself, so the header buttons wait until it has passed.
  document.body.classList.toggle('on-cover', position === 0 && cover.getBoundingClientRect().bottom > innerHeight / 3)
  const link = chapterLinks[position]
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
    // The text changes with the track, so keep the reader on the same day.
    const current = chapters.children[readingPosition() - 1]
    mode = button.dataset.mode
    displayMode()
    current?.scrollIntoView({behavior:'instant'})
    updateMargin()
  }
}

const budgets = [
  ['Low', '2,000', 'Ask for one small file you can open and test.'],
  ['Medium', '10,000', 'Add one useful feature and test it with a second example.'],
  ['High', '50,000', 'Build a complete app. Test locally before optional deployment.']
]
const slider = document.querySelector('#budget')
slider.value = localStorage.getItem('2027/budget') ?? '0'
function showBudget() {
  const [level, tokens, tip] = budgets[slider.valueAsNumber]
  const label = level + ' · ' + tokens + ' tokens'
  localStorage.setItem('2027/budget', slider.value)
  slider.setAttribute('aria-valuetext', label)
  slider.parentElement.style.setProperty('--stop', slider.value)
  document.querySelector('.level').textContent = label
  document.querySelector('#budget-note').textContent = tip + ' Aim for this total across prompts and replies. If usage is hidden, follow the build description. Set any spending limit in your tool.'
  for (const note of chapters.querySelectorAll('.budget-tip span')) {
    const id = note.closest('article').dataset.day
    const guide = edition.lessons[id].guide
    const scope = guide.scopes?.[level.toLowerCase()] ?? tip
    note.textContent = picker.value + ' · ' + label
    const assignment = note.closest('.assignment')
    const prompt = guide.challenge + ' ' + scope
    assignment.querySelector('.prompt').textContent = prompt
    assignment.querySelector('textarea').hidden = true
    assignment.querySelector('[role=status]').textContent = ''
    const copy = assignment.querySelector('.copy-prompt')
    copy.textContent = 'Copy prompt for ' + picker.value
    copy.onclick = () => copyText(assignment, [
      prompt, guide.test && 'Check the result. ' + guide.test,
      'Aim for ' + tokens + ' tokens in total, including revisions. Give me something I can save and explain how to try it. Ask before deploying or spending money.'
    ].filter(Boolean).join('\n\n'))
  }
}
slider.oninput = showBudget
picker.addEventListener('change', showBudget)
displayMode()
if (legacy) history.replaceState(null, '', '#day-' + (legacy[2] || '01'))
if (location.hash.startsWith('#day-')) {
  const jump = () => document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
  jump()
  // Embedded examples above the day grow as they load, so land on it again.
  addEventListener('load', jump, {once:true})
}
addEventListener('scroll', updateMargin, {passive:true})
addEventListener('resize', updateMargin)
document.fonts.ready.then(updateMargin)
updateMargin()
