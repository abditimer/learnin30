export function socialPosts(id, title, guide, published) {
  const heading = 'Learn AI · Day ' + id
  const link = published ? 'https://github.com/abditimer/learnin30/tree/main/challenges/' + id : ''
  const short = [heading, guide.summary, link].filter(Boolean).join('\n\n')
  const long = [
    heading + ' — ' + title,
    guide.summary,
    guide.challenge,
    'Try it with a tool you already use. What did you notice?',
    link
  ].filter(Boolean).join('\n\n')
  return { X: short, LinkedIn: long }
}

export async function copyText(section, text) {
  const status = section.querySelector('[role=status]')
  const fallback = section.querySelector('textarea')
  fallback.hidden = true
  try {
    await navigator.clipboard.writeText(text)
    status.textContent = 'Copied.'
  } catch {
    fallback.value = text
    fallback.hidden = false
    fallback.select()
    status.textContent = 'Copy the selected text.'
  }
}

export function addBrief(section, id, title, guide, published, projectMode) {
  section.className = 'discussion brief'
  section.innerHTML = `
    <h3>${projectMode ? 'What did you make?' : 'What stood out to you?'}</h3>
    <div class="copy-options"><a href="https://www.linkedin.com/in/abditimer/">Message Abdi ↗</a></div>
    <small role="status"></small>
    <textarea readonly hidden aria-label="Post to copy"></textarea>`
  const posts = socialPosts(id, title, guide, published)
  for (const [name, post] of Object.entries(posts)) {
    const button = document.createElement('button')
    button.textContent = 'Copy for ' + name
    button.className = 'copy'
    button.onclick = () => copyText(section, post)
    section.querySelector('.copy-options > a').before(button)
  }
}

export function addRoutes(project, id, guide) {
  const section = document.createElement('details')
  section.className = 'routes'
  section.innerHTML = `<summary>Other ways to run this</summary>
    <dl></dl><a href="tools.html#day-${id}">Compare all tools and costs →</a>`
  for (const [key, label] of [['online','Free online'], ['local','On your machine'], ['paid','Paid option']]) {
    const term = document.createElement('dt')
    const description = document.createElement('dd')
    term.textContent = label
    description.textContent = guide[key]
    section.querySelector('dl').append(term, description)
  }
  project.append(section)
}
