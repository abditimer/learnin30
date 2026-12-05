import test from 'node:test'
import assert from 'node:assert/strict'
import { socialPosts } from './site/brief.js'

test('preview copy omits release links and LinkedIn adds the exercise', () => {
  const guide = {summary:'A short idea.', challenge:'Try the exercise.'}
  const preview = socialPosts('03', 'Example', guide, false)
  const released = socialPosts('03', 'Example', guide, true)
  assert.doesNotMatch(preview.X + preview.LinkedIn, /https:/)
  assert.match(preview.LinkedIn, /Try the exercise/)
  assert.doesNotMatch(preview.X, /Try the exercise/)
  for (const post of Object.values(released)) {
    assert.match(post, /github\.com\/abditimer\/learnin30\/tree\/main\/challenges\/03$/)
  }
})
