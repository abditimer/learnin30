import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { available } from './calendar.js'

const preview = process.argv.includes('--preview')
const out = preview ? 'preview' : 'dist'
const today = new Date().toISOString().slice(0,10)
rmSync(out, { recursive:true, force:true })
cpSync('site', out, {recursive:true})
const lessons = {}
for (let n=1; n<=31; n++) {
  const id = String(n).padStart(2,'0')
  const source = preview && existsSync('studio/'+id) ? 'studio/'+id : 'challenges/'+id
  if (!existsSync(source) || (!preview && !available(n,today))) continue
  // Planning folders contain only a guide until the lesson is written.
  if (preview && !existsSync(source + '/title.txt')) continue
  const guide = JSON.parse(readFileSync(source + '/guide.json', 'utf8'))
  for (const field of ['summary', 'challenge', 'online', 'local', 'paid']) {
    if (!guide[field]?.trim()) throw Error('Missing ' + field + ' for day ' + id)
  }
  if (guide.scopes !== undefined) {
    for (const level of ['low', 'medium', 'high']) {
      if (typeof guide.scopes?.[level] !== 'string' || !guide.scopes[level].trim()) {
        throw Error('Missing ' + level + ' build scope for day ' + id)
      }
    }
  }
  const opening = source + '/opening.html'
  lessons[id] = {
    guide,
    title: readFileSync(source + '/title.txt', 'utf8').trim(),
    opening: existsSync(opening) ? readFileSync(opening, 'utf8') : '',
    interactive: existsSync(source + '/experiment.js')
  }
  const tracks = ['builder','researcher']
  const storyFile = ['discover.html', 'rogue.html', 'rouge.html'].find(file => existsSync(source + '/' + file))
  for (const track of tracks) {
    const lesson = readFileSync(source+'/'+track+'.html','utf8')
    lessons[id][track] = lesson
    if (!lesson.includes('https://')) throw Error('Missing further reading in '+source+'/'+track)
  }
  if (storyFile) {
    const story = readFileSync(source + '/' + storyFile, 'utf8')
    if (!story.includes('https://')) throw Error('Missing further reading in '+source+'/'+storyFile)
    lessons[id].discover = story
  }
  cpSync(source,out+'/'+id,{recursive:true})
}
writeFileSync(out+'/edition.js','export default '+JSON.stringify({preview,lessons}))
console.log(out, Object.keys(lessons).length, 'chapters available')
