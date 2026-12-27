// Run with: node --test tests/pt-br-locale/regression.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { transformSync } from 'esbuild'

const file = new URL('../../src/utils/locale.ts', import.meta.url)
const { code } = transformSync(readFileSync(file, 'utf8'), { loader: 'ts', format: 'esm' })
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64')
const locale = await import(moduleUrl)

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
