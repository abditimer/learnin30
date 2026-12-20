// A fan of individual leaves, drawn from the spine outwards.
export function illustrate(canvas) {
  const ink = canvas.getContext('2d')
  ink.scale(2, 2)
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const still = () => motion.matches || document.documentElement.dataset.motion === 'reduce'
  let visible = false
  let frame
  let target = 0
  let lean = 0

  function draw(time) {
    lean += (target - lean) * .045
    const drift = still() ? 0 : Math.sin(time / 3200) * .12 + lean
    ink.clearRect(0, 0, 600, 300)
    const colour = name => getComputedStyle(canvas).getPropertyValue(name).trim()
    const line = colour('--ink')
    ink.fillStyle = colour('--ember')
    ink.beginPath()
    ink.arc(300 + drift * 35, 53, 21, 0, Math.PI * 2)
    ink.fill()

    for (const side of [-1, 1]) {
      ink.save()
      ink.translate(300, 260)
      ink.scale(side, 1)
      for (let i = 0; i <= 46; i++) {
        const t = i / 46
        const bend = Math.sin(Math.PI * t)
        const lift = side * drift * bend
        const x = 94 + 164 * t + 31 * bend
        const y = -227 + 165 * t - 46 * bend + 45 * lift
        ink.beginPath()
        ink.moveTo(0, 0)
        ink.bezierCurveTo(20 + 80*t, -51 - 101*(1-t), x-70, y-17+75*t, x, y)
        ink.bezierCurveTo(x-42, y+95-51*t, 85+36*t, -63+92*t+32*lift, 0, 0)
        ink.strokeStyle = line
        ink.globalAlpha = .84
        ink.lineWidth = .85
        ink.stroke()
        ink.globalAlpha = 1
      }
      ink.restore()
    }
    if (visible && !still()) frame = requestAnimationFrame(draw)
  }

  function refresh() {
    cancelAnimationFrame(frame)
    draw(performance.now())
  }
  canvas.onpointermove = event => {
    target = event.offsetX / canvas.clientWidth - .5
  }
  canvas.onpointerleave = () => { target = 0 }
  motion.addEventListener('change', refresh)
  document.addEventListener('themechange', refresh)
  document.addEventListener('motionchange', refresh)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    refresh()
  }).observe(canvas)
}
