import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { POEMS } from '../src/data/poems.js'

// Fixed at df3e9bc. Includes order, lineation, titles, labels and epigraphs.
assert.equal(POEMS.length, 13)
const bytes = await readFile('src/data/poems.js', 'utf8')
assert.equal(
  createHash('sha256').update(bytes.replaceAll('\r\n', '\n')).digest('hex'),
  'b041f539c7eaa87ba189500f534c8f18c80c7ae31e2fc359dfff51a6dfc2ec6c',
  'The original cycle changed',
)
