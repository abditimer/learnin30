import test from 'node:test'
import assert from 'node:assert/strict'
import { plateHTML, motifFor } from './site/plates.js'

test('every day has its own paper-cut plate', () => {
  const seen = new Set()
  for (let day = 1; day <= 31; day++) {
    const html = plateHTML(day)
    assert.match(html, /<svg class="art"/)
    assert.match(html, new RegExp('class="numeral" aria-hidden="true">' + String(day).padStart(2, '0') + '<'))
    assert.ok(!seen.has(html), 'day ' + day + ' repeats an earlier plate')
    seen.add(html)
  }
})

test('the first ten days use ten different designs', () => {
  const motifs = new Set(Array.from({ length: 10 }, (_, i) => motifFor(i + 1)))
  assert.equal(motifs.size, 10)
})

test('neighbouring days never share a design', () => {
  for (let day = 1; day < 31; day++) assert.notEqual(motifFor(day), motifFor(day + 1))
})
