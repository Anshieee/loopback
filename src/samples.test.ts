import test from 'node:test'
import assert from 'node:assert/strict'
import { parseBulkSamples } from './samples.ts'

test('parses Codeforces Input/Output blocks', () => {
  const raw = `Input\n3\n1 2 3\nOutput\n6\nInput\n2\n4 5\nOutput\n9\n`
  assert.deepEqual(parseBulkSamples(raw), [
    { input: '3\n1 2 3\n', expected: '6\n' },
    { input: '2\n4 5\n', expected: '9\n' },
  ])
})

test('parses numbered AtCoder-style Sample Input / Sample Output headers with CRLF', () => {
  const raw = 'Sample Input 1\r\n2 3\r\nSample Output 1\r\n5\r\n\r\nSample Input 2\r\n10 20\r\nSample Output 2\r\n30\r\n'
  assert.deepEqual(parseBulkSamples(raw), [
    { input: '2 3\n', expected: '5\n' },
    { input: '10 20\n', expected: '30\n' },
  ])
})

test('preserves leading blank lines and leading spaces inside sample data', () => {
  const raw = `Input\n\n  hello\nOutput\n  world\n`
  assert.deepEqual(parseBulkSamples(raw), [
    { input: '\n  hello\n', expected: '  world\n' },
  ])
})

test('keeps input even when trailing Output header is missing and ignores unheaded noise', () => {
  assert.deepEqual(parseBulkSamples('just random text'), [])
  assert.deepEqual(parseBulkSamples('Input\n42\n'), [{ input: '42\n', expected: '' }])
})

test('does not treat data lines like output42 without whitespace as headers', () => {
  const raw = 'Input\noutput42\ninput1\nOutput\noutput42\n'
  assert.deepEqual(parseBulkSamples(raw), [
    { input: 'output42\ninput1\n', expected: 'output42\n' },
  ])
})

test('strips Codeforces/AtCoder Copy button text without stripping Copy inside sample data', () => {
  const cfSeparateLine = 'Examples\nInput\nCopy\n3\n1 2 3\nOutput\nCopy\n6\nInput\nCopy\n1\nCopy\nOutput\nCopy\nCopy\n'
  assert.deepEqual(parseBulkSamples(cfSeparateLine), [
    { input: '3\n1 2 3\n', expected: '6\n' },
    { input: '1\nCopy\n', expected: 'Copy\n' },
  ])

  const inlineCopy = 'InputCopy\n2 3\nOutputCopy\n5\nSample Input 1 Copy\n4 5\nSample Output 1 Copy\n9\n'
  assert.deepEqual(parseBulkSamples(inlineCopy), [
    { input: '2 3\n', expected: '5\n' },
    { input: '4 5\n', expected: '9\n' },
  ])
})

test('drops a Codeforces Note section after the last output', () => {
  const raw = 'Input\n3\n1 2 3\nOutput\n6\nNote\nIn the first test case the answer is 1+2+3.\n'
  assert.deepEqual(parseBulkSamples(raw), [{ input: '3\n1 2 3\n', expected: '6\n' }])
  for (const heading of ['Notes', 'Explanation', '  NOTE:  ']) {
    assert.deepEqual(parseBulkSamples(`Input\n3\nOutput\n6\n${heading}\nsome text\n`), [{ input: '3\n', expected: '6\n' }])
  }
})

test('a note between two samples changes neither sample', () => {
  const raw = 'Input\n3\n1 2 3\nOutput\n6\nNote\nThe sum is 6.\n\nInput\n2\n4 5\nOutput\n9\n'
  assert.deepEqual(parseBulkSamples(raw), [
    { input: '3\n1 2 3\n', expected: '6\n' },
    { input: '2\n4 5\n', expected: '9\n' },
  ])
})

test('keeps data lines that only start with Note', () => {
  const raw = 'Input\nNote 5\nOutput\nNote 5\n'
  assert.deepEqual(parseBulkSamples(raw), [{ input: 'Note 5\n', expected: 'Note 5\n' }])
})

test('only an Input header ends a Note section', () => {
  assert.deepEqual(parseBulkSamples('Input\n42\nNote\nignored\nOutput\nexplanation text\n'), [{ input: '42\n', expected: '' }])
  assert.deepEqual(parseBulkSamples('Input\n3\nOutput\n6\nNote\nOutput\nnot a sample\nInput\n2\nOutput\n4\n'), [
    { input: '3\n', expected: '6\n' },
    { input: '2\n', expected: '4\n' },
  ])
})
