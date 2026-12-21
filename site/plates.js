// Original paper-cut plates, one for every day of the book.
// Pure string builders: no DOM, so tests and the build can import this file.
// Each plate is a shadow box of stacked paper layers. paper.js drives the
// reveal: --p (scroll progress) and --par (parallax) are set on .plate.

const W = 800
const H = 380
const MOTIFS = ['contour', 'waves', 'petals', 'ridges', 'orbits', 'fan', 'folds', 'shell', 'stars', 'ribbons']
// Sparse designs sit in a dark box so the paper stands out; full-bleed ones stay light.
const DARK = new Set(['petals', 'fan', 'orbits', 'shell', 'stars'])

function seeded(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const n1 = value => value.toFixed(1)

// A closed, smooth curve through the points (Catmull-Rom to Bezier).
function smooth(pts) {
  const count = pts.length
  let d = 'M' + n1(pts[0][0]) + ' ' + n1(pts[0][1])
  for (let i = 0; i < count; i++) {
    const [a, b, c, e] = [pts[(i - 1 + count) % count], pts[i], pts[(i + 1) % count], pts[(i + 2) % count]]
    d += 'C' + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(n1).join(' ')
  }
  return d + 'Z'
}

const trace = html => ({ t: true, html })

function contour(r, c) {
  const cx = 200 + r() * 400
  const cy = 120 + r() * 100
  const ph = [r() * 6, r() * 6, r() * 6]
  const loop = (R, j) => smooth(Array.from({ length: 30 }, (_, a) => {
    const t = a / 30 * Math.PI * 2
    const wobble = 1 + .16 * Math.sin(2 * t + ph[0] + j * .35) + .1 * Math.sin(3 * t + ph[1] - j * .2) + .05 * Math.sin(5 * t + ph[2])
    return [cx + Math.cos(t) * R * wobble * 1.35, cy + Math.sin(t) * R * wobble * .62]
  }))
  const layers = []
  for (let j = 0; j < 8; j++) layers.push(`<path d="${loop(330 - j * 38, j)}" fill="${c(j)}"/>`)
  let lines = ''
  for (let j = 0; j < 7; j++) lines += `<path pathLength="1" d="${loop(311 - j * 38, j + .5)}" stroke="var(--ink)" stroke-opacity=".55" stroke-width="1.2" fill="none"/>`
  layers.push(trace(lines))
  layers.origin = [cx, cy]
  return layers
}

function waves(r, c) {
  const layers = []
  for (let i = 0; i < 6; i++) {
    const y0 = 70 + i * 46
    const amp = 14 + r() * 24
    const f = .006 + r() * .008
    const ph = r() * 6
    const ph2 = r() * 6
    let d = `M-40 ${H + 80}`
    for (let x = -40; x <= W + 40; x += 36) {
      d += `L${x} ${n1(y0 + amp * Math.sin(x * f + ph) + amp * .45 * Math.sin(x * f * 2.3 + ph2))}`
    }
    layers.push(`<path d="${d}L${W + 40} ${H + 80}Z" fill="${c(i)}"/>`)
  }
  return layers
}

function petals(r, c) {
  const cx = W * (.3 + .4 * r())
  const cy = H * .55
  const layers = []
  const lengths = [290, 215, 150, 95]
  lengths.forEach((len, ring) => {
    const count = 8 + Math.floor(r() * 7)
    const offset = r() * 360
    let shapes = ''
    for (let i = 0; i < count; i++) {
      const a = offset + i * 360 / count
      const rad = a * Math.PI / 180
      const mid = 26 + len / 2
      const x = cx + Math.cos(rad) * mid
      const y = cy + Math.sin(rad) * mid
      shapes += `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${len / 2}" ry="${n1(len * (.13 + r() * .06))}" transform="rotate(${n1(a)} ${n1(x)} ${n1(y)})"/>`
    }
    layers.push(`<g fill="${c(ring)}">${shapes}</g>`)
  })
  layers.push(`<circle cx="${n1(cx)}" cy="${n1(cy)}" r="20" fill="var(--ink)"/>`)
  layers.origin = [cx, cy]
  return layers
}

function ridges(r, c) {
  const layers = [`<circle cx="${n1(150 + r() * 500)}" cy="${n1(66 + r() * 40)}" r="${n1(34 + r() * 20)}" fill="var(--ink)"/>`]
  for (let i = 0; i < 5; i++) {
    const base = 120 + i * 40
    let d = `M-40 ${H + 80}`
    let k = 0
    for (let x = -40; x <= W + 40; x += 44 + r() * 30, k++) {
      d += `L${n1(x)} ${n1(base - (k % 2 ? 14 + r() * (58 - i * 7) : r() * 12))}`
    }
    layers.push(`<path d="${d}L${W + 40} ${H + 80}Z" fill="${c(i)}"/>`)
  }
  return layers
}

function orbits(r, c) {
  const cx = W * (.25 + .5 * r())
  const cy = H * .5
  const layers = []
  for (let i = 0; i < 6; i++) {
    const R = 44 + i * 36
    const start = r() * Math.PI * 2
    const arcs = 1 + Math.floor(r() * 2)
    let d = ''
    let dots = ''
    for (let k = 0; k < arcs; k++) {
      const a0 = start + k * Math.PI
      const sweep = 1.1 + r() * 1.7
      const a1 = a0 + sweep
      d += `M${n1(cx + Math.cos(a0) * R)} ${n1(cy + Math.sin(a0) * R)}A${R} ${R} 0 ${sweep > Math.PI ? 1 : 0} 1 ${n1(cx + Math.cos(a1) * R)} ${n1(cy + Math.sin(a1) * R)}`
      dots = `<circle cx="${n1(cx + Math.cos(a1) * R)}" cy="${n1(cy + Math.sin(a1) * R)}" r="9" fill="var(--ink)"/>`
    }
    layers.push(trace(`<path pathLength="1" d="${d}" fill="none" stroke="${c(i)}" stroke-width="22"/>`))
    layers.push(dots)
  }
  layers.origin = [cx, cy]
  return layers
}

function fan(r, c) {
  const bx = W / 2 + (r() - .5) * 220
  const by = H + 30
  const layers = []
  ;[330, 250, 175].forEach((len, pass) => {
    const count = 9 + Math.floor(r() * 6)
    const wid = 34 + r() * 22
    let leaves = ''
    for (let i = 0; i < count; i++) {
      const a = -72 + (144 * (i + (pass % 2 ? .5 : 0))) / count
      leaves += `<path transform="translate(${n1(bx)} ${by}) rotate(${n1(a)})" d="M0 0Q${n1(wid)} ${n1(-len * .45)} 0 ${-len}Q${n1(-wid)} ${n1(-len * .45)} 0 0Z"/>`
    }
    layers.push(`<g fill="${c(pass)}">${leaves}</g>`)
  })
  layers.push(`<circle cx="${n1(bx)}" cy="${by - 6}" r="30" fill="var(--ink)"/>`)
  layers.origin = [bx, by]
  return layers
}

function folds(r, c) {
  const cols = 10
  const rows = 5
  const w = W / cols
  const h = H / rows
  const grid = []
  for (let j = -1; j <= rows + 1; j++) {
    grid.push([])
    for (let i = -1; i <= cols + 1; i++) grid[j + 1].push([i * w + (r() - .5) * w * .4, j * h + (r() - .5) * h * .5])
  }
  const groups = [[], [], [], []]
  for (let j = 0; j < rows + 2; j++) {
    for (let i = 0; i < cols + 2; i++) {
      const [a, b, d, e] = [grid[j][i], grid[j][i + 1], grid[j + 1][i], grid[j + 1][i + 1]]
      const tone = (i + j + (r() < .3 ? 1 : 0)) % 4
      const path = tri => 'M' + tri.map(p => n1(p[0]) + ' ' + n1(p[1])).join('L') + 'Z'
      groups[tone].push(path([a, b, d]), path([b, e, d]))
    }
  }
  return groups.map((paths, i) => `<path d="${paths.join('')}" fill="${c(i)}"/>`)
}

function shell(r, c) {
  let R = 172
  const q = .84 + r() * .04
  let cx = W * (.35 + .3 * r())
  let cy = H / 2
  let theta = r() * 6
  const phi = .55 + r() * .4
  const layers = []
  for (let i = 0; i < 10; i++) {
    layers.push(`<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(R)}" fill="${c(i)}"/>`)
    const next = R * q
    cx += (R - next) * Math.cos(theta)
    cy += (R - next) * Math.sin(theta)
    theta += phi
    R = next
  }
  layers.origin = [W / 2, H / 2]
  return layers
}

function star(cx, cy, R, points, spin) {
  let d = ''
  for (let i = 0; i < points * 2; i++) {
    const a = spin + i * Math.PI / points
    const rad = i % 2 ? R * .28 : R
    d += (i ? 'L' : 'M') + n1(cx + Math.cos(a) * rad) + ' ' + n1(cy + Math.sin(a) * rad)
  }
  return d + 'Z'
}

function stars(r, c) {
  const layers = [`<circle cx="${n1(120 + r() * 560)}" cy="${n1(120 + r() * 100)}" r="120" fill="${c(0)}"/>`]
  ;[[54, 5], [36, 9], [24, 14], [14, 22]].forEach(([size, count], i) => {
    let shapes = ''
    for (let k = 0; k < count; k++) {
      const x = r() * W
      const y = r() * H
      shapes += r() < .5 ? `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(size * .5)}"/>` : `<path d="${star(x, y, size, r() < .5 ? 4 : 5, r() * 3)}"/>`
    }
    layers.push(`<g fill="${c(i + 1)}">${shapes}</g>`)
  })
  return layers
}

function ribbons(r, c) {
  const layers = []
  for (let i = 0; i < 5; i++) {
    const a = 30 + i * 62
    const b = 30 + ((i * 3) % 5) * 62
    const d = `M-40 ${a}C${n1(160 + r() * 80)} ${n1(a + (r() - .5) * 300)} ${n1(480 + r() * 120)} ${n1(b + (r() - .5) * 300)} ${W + 40} ${b}`
    layers.push(trace(`<path pathLength="1" d="${d}" fill="none" stroke="${c(i)}" stroke-width="${n1(44 + r() * 28)}" stroke-linecap="round"/>`))
  }
  return layers
}

const BUILD = { contour, waves, petals, ridges, orbits, fan, folds, shell, stars, ribbons }

export function motifFor(day) {
  // Ten designs. The first ten days each get a different one; later days rotate the order.
  const d = Number(day) - 1
  return MOTIFS[(d + 3 * Math.floor(d / 10)) % MOTIFS.length]
}

// The shadow box for one day: stacked paper and a cut numeral.
export function plateHTML(day) {
  const d = Number(day)
  const id = String(d).padStart(2, '0')
  const motif = motifFor(d)
  const palette = ['sage', 'ember', 'clay', 'paper']
  const colour = i => `var(--${palette[(i + d) % palette.length]})`
  const layers = BUILD[motif](seeded(d * 9973 + 17), colour)
  const origin = layers.origin || [W / 2, H / 2]
  const groups = layers.map((layer, k) =>
    `<g class="l${layer.t ? ' t' : ''}" style="--k:${k}" filter="url(#sh-${id})">${layer.t ? layer.html : layer}</g>`).join('')
  return `<figure class="plate" data-plate="${motif}"${DARK.has(motif) ? ' data-tone="dark"' : ''}>
<div class="frame"><svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" style="--n:${layers.length};--ox:${n1(origin[0])}px;--oy:${n1(origin[1])}px" aria-hidden="true" focusable="false">
<defs><filter id="sh-${id}" filterUnits="userSpaceOnUse" x="-80" y="-80" width="${W + 160}" height="${H + 200}"><feGaussianBlur in="SourceAlpha" stdDeviation="5.5" result="b1"/><feOffset in="b1" dy="8" result="o1"/><feComponentTransfer in="o1" result="soft"><feFuncA type="linear" slope=".34"/></feComponentTransfer><feGaussianBlur in="SourceAlpha" stdDeviation="1" result="b2"/><feOffset in="b2" dy="1.8" result="o2"/><feComponentTransfer in="o2" result="tight"><feFuncA type="linear" slope=".45"/></feComponentTransfer><feMerge><feMergeNode in="soft"/><feMergeNode in="tight"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="gr-${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${d}"/><feColorMatrix type="saturate" values="0"/></filter></defs>${groups}<rect class="grain" width="${W}" height="${H}" filter="url(#gr-${id})"/></svg>
<span class="numeral" aria-hidden="true">${id}</span></div></figure>`
}
