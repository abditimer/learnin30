import edition from './edition.js'
import { illustrate } from './art.js'

const introductions = {
  user: 'Each day this January, try one idea with an AI tool. By the end of each week, you’ll have made something you can use.',
  builder: 'Each day, explore an idea in AI by building something small. Start with a few lines of code and work towards an application of your own.',
  researcher: 'Read one paper each day in January. Follow the ideas behind modern AI and keep a notebook of your own experiments and questions.'
}

const titles = `Can machines think?
Learning from examples
Predicting the next word
Learning from mistakes
How text becomes tokens
Paying attention
Putting the pieces together
What does meaning look like?
Words in context
Teaching by example
Following instructions
When answers sound convincing
Finding evidence
Measuring quality
Recognising objects
Connecting pictures and words
Making images from noise
Working in latent space
Listening to speech
Asking questions about pictures
Combining different media
Working through a problem
Using tools
Planning and acting
Working with documents
Whose instructions count?
Comparing models
Choosing a workflow
Adapting a model
Finishing your project
A month in review`.split('\n')
const chapters = document.querySelector('#chapters')
const buttons = document.querySelectorAll('[data-mode]')
const legacy = location.hash.match(/^#(user|builder|researcher)(?:\/(\d\d))?$/)
const saved = legacy?.[1] || localStorage.getItem('2027/mode')
let mode = Object.hasOwn(introductions, saved) ? saved : 'user'

illustrate(document.querySelector('.cover canvas'))
for (const [index, title] of titles.entries()) {
  const day = index + 1
  const id = String(day).padStart(2, '0')
  const article = document.createElement('article')
  article.id = 'day-' + id
  article.dataset.day = id
  article.innerHTML = `<p class="day">Day ${id}</p><h2>${title}</h2>`
  if (edition.lessons[id]) {
    article.insertAdjacentHTML('beforeend', `
      <canvas width="600" height="600" aria-hidden="true"></canvas>
      <div class="lesson"></div>
      <button class="complete"></button>`)
    illustrate(article.querySelector('canvas'), day)
    const button = article.querySelector('.complete')
    button.onclick = () => {
      const key = progressKey(id)
      localStorage.setItem(key, localStorage.getItem(key) === 'yes' ? 'no' : 'yes')
      showProgress(article)
    }
  } else {
    article.className = 'locked'
    article.insertAdjacentHTML('beforeend',
      `<time datetime="2027-01-${id}">Opens ${day} January</time>`)
  }
  chapters.append(article)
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
  for (const article of chapters.querySelectorAll('article:not(.locked)')) {
    const content = article.querySelector('.lesson')
    content.innerHTML = edition.lessons[article.dataset.day][mode]
    for (const heading of content.querySelectorAll('h2')) {
      const subheading = document.createElement('h3')
      subheading.textContent = heading.textContent
      heading.replaceWith(subheading)
    }
    showProgress(article)
  }
}

for (const button of buttons) {
  button.onclick = () => {
    if (button.dataset.mode === mode) return
    const current = [...chapters.children].find(article => article.getBoundingClientRect().bottom > 80)
    const reading = current && current.getBoundingClientRect().top < 80
    mode = button.dataset.mode
    displayMode()
    if (reading) current.scrollIntoView({behavior:'instant'})
  }
}

displayMode()
if (legacy) history.replaceState(null, '', '#day-' + (legacy[2] || '01'))
if (location.hash.startsWith('#day-')) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
}
