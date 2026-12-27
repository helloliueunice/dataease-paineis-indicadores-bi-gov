// Run with: node --experimental-strip-types --test tests/pt-br-locale/regression.mjs
import assert from 'node:assert/strict'
import { test } from 'node:test'

const locale = await import('../../src/utils/locale.ts')

test('defaults the interface language to pt-BR', () => {
  assert.equal(locale.DEFAULT_LOCALE, 'pt-BR')
  assert.deepEqual(locale.BUILTIN_LOCALES, ['pt-BR', 'zh-CN', 'en', 'tw'])
  assert.equal(locale.resolveLocale([]), 'pt-BR')
})

test('maps browser Portuguese tags to pt-BR', () => {
  for (const tag of ['pt', 'pt-BR', 'pt_BR', 'pt-PT', 'pt-MZ', 'PT-br']) {
    assert.equal(locale.matchLocale(tag), 'pt-BR')
  }
})

test('keeps English and Chinese locale matching', () => {
  assert.equal(locale.matchLocale('en-US'), 'en')
  assert.equal(locale.matchLocale('zh-CN'), 'zh-CN')
  assert.equal(locale.matchLocale('zh-TW'), 'tw')
  assert.equal(locale.matchSupportedLocale('pt-BR'), 'pt-BR')
})
