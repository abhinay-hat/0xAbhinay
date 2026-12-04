// Run: node scripts/check-punch.ts  (Node 24 strips types natively)
import assert from 'node:assert/strict'
import { holes, ROWS } from '../src/punch.ts'

const rows = (ch: string) => holes(ch).map((i) => ROWS[i])

assert.deepEqual(rows('A'), ['12', '1'])
assert.deepEqual(rows('I'), ['12', '9'])
assert.deepEqual(rows('J'), ['11', '1'])
assert.deepEqual(rows('P'), ['11', '7'])
assert.deepEqual(rows('S'), ['0', '2'])
assert.deepEqual(rows('Z'), ['0', '9'])
assert.deepEqual(rows('0'), ['0'])
assert.deepEqual(rows('7'), ['7'])
assert.deepEqual(rows(' '), [])
console.log('punch: ok')
