import test from 'node:test'
import assert from 'node:assert/strict'
import { available } from './calendar.js'
test('January opens one day at a time and stays open',()=>{
  assert.equal(available(1,'2026-12-31'),false)
  assert.equal(available(1,'2027-01-01'),true)
  assert.equal(available(10,'2027-01-09'),false)
  assert.equal(available(31,'2027-01-31'),true)
  assert.equal(available(31,'2028-01-01'),true)
})
