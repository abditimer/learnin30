// Three rotating orbits share a centre. Each chapter changes their geometry.
export function illustrate(canvas, day = 0) {
  const pen = canvas.getContext('2d')
  pen.scale(3, 3)
  pen.translate(100, 100)
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let visible = false
  let frame
  let tilt = 0

  function draw(time) {
    pen.clearRect(-100, -100, 200, 200)
    const phase = motion.matches ? 0 : time / 9000
    const count = day ? 9 : 3
    for (let i = 0; i < count; i++) {
      const angle = i * Math.PI / count + phase * .18 + tilt + day
      const minor = day ? 18 + 12 * Math.sin(phase + day) : 34 + 8 * Math.sin(phase)
      pen.save()
      pen.rotate(angle)
      pen.beginPath()
      pen.ellipse(0, 0, 78, minor, 0, 0, Math.PI * 2)
      pen.strokeStyle = day ? '#292723ac' : '#282623'
      pen.lineWidth = day ? .9 : 1.6
      pen.stroke()
      if (i < 3) {
        const t = phase * (i + 1) + i * 2.4 + .4
        pen.beginPath()
        pen.arc(78 * Math.cos(t), minor * Math.sin(t), 3.7, 0, Math.PI * 2)
        pen.fillStyle = '#211f1e'
        pen.fill()
      }
      pen.restore()
    }
    if (visible && !motion.matches) frame = requestAnimationFrame(draw)
  }

  function refresh() {
    cancelAnimationFrame(frame)
    draw(performance.now())
  }
  canvas.onpointermove = event => {
    if (!motion.matches) tilt = (event.offsetX / canvas.clientWidth - .5) * .6
  }
  motion.addEventListener('change', refresh)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    refresh()
  }).observe(canvas)
}
