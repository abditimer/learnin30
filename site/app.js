import { picker } from './tools.js'
import { addBrief } from './brief.js'
import edition from './edition.js'
import { illustrate } from './art.js'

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
  researcher: {
    audience: 'Curious about the theory',
    time: '30–90 min',
    outcome: 'Read 31 papers. Test one idea from each and collect your findings in a research notebook.'
  }
}

const chapters = document.querySelector('#chapters')
const margin = document.querySelector('.margin')
const buttons = document.querySelectorAll('[data-mode]')
const legacy = location.hash.match(/^#(user|builder|researcher)(?:\/(\d\d))?$/)
const saved = legacy?.[1] || localStorage.getItem('2027/mode')
let mode = Object.hasOwn(tracks, saved) ? saved : 'user'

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
    ${lesson.opening}
    <div class="lesson"></div>
    <button class="complete"></button>`
  article.querySelector('h2').textContent = lesson.title
  addBrief(article, id, lesson, !edition.preview)
  chapters.append(article)
  if (lesson.interactive) import('./' + id + '/experiment.js')

  const link = document.createElement('a')
  link.href = '#' + article.id
  link.textContent = 'Day ' + id
  link.title = 'Day ' + id + ' · ' + lesson.title
  link.setAttribute('aria-label', link.title)
  margin.append(link)

  article.querySelector('.complete').onclick = () => {
    const key = progressKey(id)
    localStorage.setItem(key, localStorage.getItem(key) === 'yes' ? 'no' : 'yes')
    showProgress(article)
  }
}

const first = chapters.firstElementChild
if (first) {
  margin.hidden = false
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

function showProgress(article) {
  const complete = localStorage.getItem(progressKey(article.dataset.day)) === 'yes'
  const button = article.querySelector('.complete')
  button.textContent = complete ? 'Completed ✓ · Undo' : 'Mark complete'
  button.setAttribute('aria-pressed', String(complete))
}

function displayMode() {
  localStorage.setItem('2027/mode', mode)
  const track = tracks[mode]
  document.querySelector('.audience').textContent = track.audience + ' · ' + track.time + ' a day'
  document.querySelector('.outcome').textContent = track.outcome
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode))
  }
  for (const article of chapters.children) {
    const content = article.querySelector('.lesson')
    content.innerHTML = edition.lessons[article.dataset.day][mode]
    showProgress(article)
  }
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
  if (!first) return
  const link = margin.children[readingPosition()]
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
    if (readingLesson) lesson.scrollIntoView({behavior:'instant'})
    updateMargin()
  }
}

displayMode()
if (legacy) history.replaceState(null, '', '#day-' + (legacy[2] || '01'))
if (location.hash.startsWith('#day-')) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
}
window.addEventListener('scroll', updateMargin, {passive:true})
window.addEventListener('resize', updateMargin)
document.fonts.ready.then(updateMargin)
updateMargin()
