import assert from 'node:assert/strict'
import { test } from 'node:test'
import { digits, exactCount, fold, search } from './uzbek.ts'

const words = (source: string, query: string) =>
  search(source, query).map(({ start, end }) => source.slice(start, end))

test('every spelling of one word folds to the same text', () => {
  for (const form of ["to'lov", 'to‘lov', 'toʻlov', 'to`lov', 'тўлов', 'ТЎЛОВ', 'тўлoв']) {
    assert.equal(fold(form).text, "to'lov", form)
  }
})

test('o and oʻ stay different letters', () => {
  assert.notEqual(fold('ot').text, fold('oʻt').text)
})

test('hits cover the whole original word, suffixes included', () => {
  assert.deepEqual(words('Бу тўловни қабул қилинг.', "to'lov"), ['тўловни'])
  assert.deepEqual(words('Шартноманинг шарти', 'shartnoma'), ['Шартноманинг'])
  assert.deepEqual(words('Shartnom\u0430 №48', 'шартнома'), ['Shartnom\u0430'])
})

test('a query only matches from the start of a word', () => {
  assert.deepEqual(words('yakun kun', 'kun'), ['kun'])
})

test('empty and unmatched queries return nothing', () => {
  assert.deepEqual(search('matn', '  '), [])
  assert.deepEqual(search('matn', 'zzz'), [])
  assert.equal(exactCount('matn', ''), 0)
})

test('digits reads through scanner look-alikes', () => {
  assert.equal(digits('l2 5OO OOO'), '12500000')
  assert.equal(digits('12 500 000'), '12500000')
})
