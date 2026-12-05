import edition from './edition.js'
import { illustrate } from './art.js'

const introductions = {
  user: 'What can you do with artificial intelligence? Try one small experiment each day and turn what you learn into something useful by the end of the week.',
  builder: 'How does a machine learn? Start with a few lines of code. Each day, build a working experiment and find out where it breaks.',
  researcher: 'How did we get here? Read one paper each day in January, retrace an experiment and keep a notebook of questions worth pursuing.'
}

const chapters = document.querySelector('#chapters')
const margin = document.querySelector('.margin')
const buttons = document.querySelectorAll('[data-mode]')
const legacy = location.hash.match(/^#(user|builder|researcher)(?:\/(\d\d))?$/)
const saved = legacy?.[1] || localStorage.getItem('2027/mode')
let mode = Object.hasOwn(introductions, saved) ? saved : 'user'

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
  document.querySelector('#introduction').textContent = introductions[mode]
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode))
  }
  for (const article of chapters.children) {
    const content = article.querySelector('.lesson')
    content.innerHTML = edition.lessons[article.dataset.day][mode]
    showProgress(article)
  }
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
