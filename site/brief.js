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

export function addBrief(article, id, lesson, published) {
  const section = document.createElement('section')
  section.className = 'brief'
  section.innerHTML = `
    <h3>TLDR</h3>
    <p class="takeaway"></p>
    <div class="copy-options"></div>
    <small role="status"></small>
    <textarea readonly hidden aria-label="Post to copy"></textarea>
    <details class="routes">
      <summary>Run this with your tools</summary>
      <dl></dl>
      <a href="tools.html#day-${id}">Compare all tools and costs →</a>
    </details>`
  section.querySelector('.takeaway').textContent = lesson.guide.summary
  const posts = socialPosts(id, lesson.title, lesson.guide, published)
  const status = section.querySelector('[role=status]')
  const fallback = section.querySelector('textarea')
  for (const [name, post] of Object.entries(posts)) {
    const button = document.createElement('button')
    button.textContent = 'Copy for ' + name
    button.onclick = async () => {
      fallback.hidden = true
      try {
        await navigator.clipboard.writeText(post)
        status.textContent = name + ' text copied.'
      } catch {
        fallback.value = post
        fallback.hidden = false
        fallback.select()
        status.textContent = 'Copy the selected text.'
      }
    }
    section.querySelector('.copy-options').append(button)
  }
  for (const [key, label] of [['online','Free online'], ['local','On your machine'], ['paid','Paid option']]) {
    const term = document.createElement('dt')
    const description = document.createElement('dd')
    term.textContent = label
    description.textContent = lesson.guide[key]
    section.querySelector('dl').append(term, description)
  }
  article.querySelector('h2').after(section)
}
