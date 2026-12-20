import { picker } from './tools.js'
import { addBrief, addRoutes } from './brief.js'
import edition from './edition.js'
import { illustrate } from './art.js'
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
    audience: 'New to AI',
    time: '5–15 min',
    outcome: 'Try everyday AI tools. Make a game, a calendar and a short film you can keep.'
  },
  builder: {
    audience: 'Developers and data scientists',
    time: '20–45 min',
    outcome: 'Build a model playground and a personal agent. Stretch goals take each project further.'
  },
  rogue: {
    audience: 'Here to be convinced',
    time: '1 min',
    outcome: 'One surprising AI story a day. Follow the link to read or watch it for yourself.'
  },
  researcher: {
    audience: 'Curious about the theory',
    time: '30–90 min',
    outcome: 'Read one paper a day with Abdi. Share what caught your attention.'
  }
}

const chapters = document.querySelector('#chapters')
const margin = document.querySelector('.margin')
const buttons = document.querySelectorAll('[data-mode]')
const legacy = location.hash.match(/^#(user|builder|researcher|rogue|rouge)(?:\/(\d\d))?$/)
const saved = legacy?.[1] || localStorage.getItem('2027/mode')
const normalized = saved === 'rouge' ? 'rogue' : saved
let mode = Object.hasOwn(tracks, normalized) ? normalized : 'user'

const comparison = document.querySelector('.tracks')
for (const button of buttons) {
  const track = tracks[button.dataset.mode]
  const option = button.cloneNode(true)
  option.removeAttribute('data-mode')
  option.removeAttribute('aria-pressed')
  const audience = document.createElement('small')
  audience.textContent = track.audience + ' · ' + track.time + ' a day'
  const outcome = document.createElement('span')
  outcome.textContent = track.outcome
  option.append(audience, outcome)
  option.onclick = () => {
    button.click()
    comparison.parentElement.open = false
    document.querySelector('.compare summary').focus({preventScroll:true})
  }
  comparison.append(option)
}

illustrate(document.querySelector('canvas'))
for (const id of Object.keys(edition.lessons).sort()) {
  const lesson = edition.lessons[id]
  const article = document.createElement('article')
  article.id = 'day-' + id
  article.dataset.day = id
  article.innerHTML = `<p class="day">Day ${id}</p><h2></h2>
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
  start.textContent = 'Begin day ' + first.dataset.day + '  ↓'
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
  button.textContent = complete ? 'Completed ✓ · Undo' : 'Mark complete'
  button.setAttribute('aria-pressed', String(complete))
}

function displayMode() {
  localStorage.setItem('2027/mode', mode)
  const projectMode = mode === 'user' || mode === 'builder'
  document.querySelector('.dock').hidden = !projectMode
  const track = tracks[mode]
  document.querySelector('.audience').textContent = track.audience + ' · ' + track.time + ' a day'
  document.querySelector('.outcome').textContent = track.outcome
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode))
  }
  for (const article of chapters.children) {
    const content = article.querySelector('.lesson')
    const id = article.dataset.day
    const lesson = edition.lessons[id]
    const fragment = lesson[mode]
    const project = article.querySelector('.project')
    project.hidden = !projectMode
    if (projectMode && !project.hasChildNodes()) {
      project.innerHTML = `<h3>The idea</h3><p class="takeaway"></p>
        <h3>Today’s project</h3><p class="budget-tip"></p>${lesson.opening}`
      project.querySelector('.takeaway').textContent = lesson.guide.summary
      addRoutes(project, id, lesson.guide)
      if (lesson.interactive) import('./' + id + '/experiment.js')
    }
    content.innerHTML = fragment ?? '<p>Rogue is unavailable for this day. Choose another track above to continue.</p>'
    const heading = content.querySelector('h3')
    const title = projectMode ? lesson.title : heading?.textContent || 'Rogue'
    if (!projectMode) heading?.remove()
    article.querySelector('h2').textContent = title
    margin.querySelector(`[href="#day-${id}"]`).setAttribute('aria-label', 'Day ' + Number(id) + ' · ' + title)
    const discussion = article.querySelector('.discussion')
    discussion.hidden = !fragment
    if (fragment) addBrief(discussion, id, title, projectMode ? lesson.guide : {
      summary: title + ' — ' + content.querySelector('a').href,
      challenge: 'What stood out to you?'
    }, !edition.preview, projectMode)
    article.querySelector('.complete').hidden = !fragment
    showProgress(article)
  }
  showBudget(false)
  document.dispatchEvent(new Event("modechange"))
}

// Read the chapter crossing the upper third of the page, including short final chapters.
function readingPosition() {
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 1) return chapters.children.length
  let index = 0
  for (const article of chapters.children) {
    if (article.getBoundingClientRect().top > innerHeight / 3) break
    index++
  }
  return index
}

let active
function updateMargin() {
  const link = chapterLinks[readingPosition()]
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
    const current = chapters.children[readingPosition() - 1]
    const lesson = current?.querySelector('.lesson')
    const readingLesson = lesson && lesson.getBoundingClientRect().top < 80
    mode = button.dataset.mode
    displayMode()
    if (current && (readingLesson || current.getBoundingClientRect().top < 100)) current.scrollIntoView({behavior:'instant'})
    updateMargin()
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
  for (const note of chapters.querySelectorAll('.budget-tip')) {
    note.textContent = level + ' compute · ' + tip
  }
}
slider.oninput = () => showBudget(true)
displayMode()
if (legacy) history.replaceState(null, '', '#day-' + (legacy[2] || '01'))
if (location.hash.startsWith('#day-')) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
}
window.addEventListener('scroll', updateMargin, {passive:true})
window.addEventListener('resize', updateMargin)
document.fonts.ready.then(updateMargin)
updateMargin()
