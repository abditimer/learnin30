import edition from './edition.js'
import {landscape} from './art.js'

const tracks = {
  user:['User','Use AI for everyday tasks'],
  builder:['Builder','Make something with code'],
  researcher:['Researcher','Read 31 papers in 31 days']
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
const page=document.querySelector('#page')
const entries=Object.entries(tracks)
const done=key=>localStorage.getItem('2027/'+key)==='yes'
const pad=n=>String(n).padStart(2,'0')
let request=0
async function render(){
  const current=++request
  const [track,id]=location.hash.slice(1).split('/')
  const preview=edition.preview?'<p class="meta">Private draft preview</p>':''
  if(!Object.hasOwn(tracks,track)){
    page.innerHTML=`<section class="cover">${preview}<div class="meta">January 2027</div>
      <h1>Learn AI in 30 Days</h1>
      <p>Join me for one idea a day this January. Try it in everyday life, build it in code, or read the paper behind it.</p>
      <canvas width="1500" height="430" aria-hidden="true"></canvas>
      <nav class="paths" aria-label="Choose a path">${entries.map(([key,[name,description]])=>
        `<a href="#${key}">The ${name} ↗<small>${description}</small></a>`).join('')}</nav></section>`
    landscape(page.querySelector('canvas'))
  }else{
    const open=edition.days.includes(id)
    const nav='<nav><a href="#">← Cover</a>'+entries.map(([key,[name]])=>
      `<a href="#${key}${open?'/'+id:''}" ${key===track?'aria-current="page"':''}>${name}</a>`).join('')+'</nav>'
    if(!open){
      page.innerHTML=preview+nav+`<h1>The ${tracks[track][0]}</h1>
        <p>${tracks[track][1]}. A chapter opens each day in January 2027. We wrap up together on the 31st.</p>`+
        titles.map((title,i)=>{
          const day=pad(i+1)
          const label='<small>'+day+'</small>'+title
          return edition.days.includes(day)?
            `<a class="row" href="#${track}/${day}">${label}<small>${done(track+'/'+day)?'Done ✓':'Open →'}</small></a>`:
            `<div class="row locked">${label}<small>Opens ${i+1} Jan</small></div>`
        }).join('')
    }else{
      const key=track+'/'+id
      const back=`<a href="#${track}">← All chapters</a>`
      page.innerHTML=nav+'<p>Opening chapter…</p>'
      try{
        const response=await fetch(id+'/'+track+'.html')
        if(!response.ok) throw Error()
        const lesson=await response.text()
        if(current!==request)return
        const next=pad(Number(id)+1)
        page.innerHTML=preview+nav+`<article><div class="meta">January ${id} · The ${tracks[track][0]}</div>
          <h1>${titles[Number(id)-1]}</h1>${lesson}
          <p><button></button></p><nav>${back}${edition.days.includes(next)?'<a href="#'+track+'/'+next+'">Next chapter →</a>':''}</nav></article>`
        const button=page.querySelector('article > p > button')
        function update(){
          button.textContent=done(key)?'Completed ✓ · Undo':'Mark complete'
        }
        button.onclick=()=>{
          localStorage.setItem('2027/'+key,done(key)?'no':'yes')
          update()
        }
        update()
      }catch{
        if(current===request)page.innerHTML=back+'<p>Could not open this chapter. Please reload.</p>'
      }
    }
  }
  page.focus({preventScroll:true})
  window.scrollTo(0,0)
}
window.addEventListener('hashchange',render)
render()
