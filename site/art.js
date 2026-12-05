// Each ridge hides the lines behind it, like successive layers of a woodcut.
export function landscape(canvas) {
  const pen = canvas.getContext('2d')
  function draw(offset) {
    pen.fillStyle='#f8f6ef'
    pen.fillRect(0,0,1500,430)
    pen.fillStyle='#d95229'
    pen.beginPath()
    pen.arc(890+offset,135,92,0,2*Math.PI)
    pen.fill()
    for(let layer=0;layer<3;layer++){
      for(let line=0;line<48;line++){
        pen.beginPath()
        for(let x=0;x<=1500;x+=3){
          const t=x/1500
          const envelope=Math.sin(Math.PI*t)
          const wave=Math.sin(7*t+layer*2.3+line*.022+offset*.001)
          const ripple=8*Math.sin(24*t+layer+line*.05)+2*Math.sin(67*t+line*.1)
          const y=425-envelope*(206-layer*52+wave*93+ripple-line*6)
          pen.lineTo(x,y)
        }
        pen.strokeStyle='#22342c'
        pen.lineWidth=2.1
        pen.stroke()
        pen.lineTo(1500,435)
        pen.lineTo(0,435)
        pen.fillStyle='#f8f6ef'
        pen.fill()
      }
    }
  }
  draw(0)
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    canvas.onpointermove=e=>draw(150*(e.offsetX/canvas.clientWidth-.5))
}
