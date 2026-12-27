// Run with: node --test tests/pt-br-number-format/regression.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { transformSync } from 'esbuild'

const file = new URL('../../src/views/chart/components/js/numberLocale.ts', import.meta.url)
const { code } = transformSync(readFileSync(file, 'utf8'), { loader: 'ts', format: 'esm' })
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64')
const numberLocale = await import(moduleUrl)

test('maps pt, pt-BR and pt-PT to Brazilian number formatting', () => {
  for (const locale of ['pt', 'pt-BR', 'pt_BR', 'pt-PT', 'pt-MZ']) {
    assert.equal(numberLocale.usesBrazilianNumberFormat(locale), true)
    assert.equal(numberLocale.resolveNumberLocaleStyle(locale), 'pt-BR')
  }
  for (const locale of ['en', 'en-US', 'zh-CN', 'tw', 'zh-TW']) {
    assert.equal(numberLocale.usesBrazilianNumberFormat(locale), false)
    assert.equal(numberLocale.resolveNumberLocaleStyle(locale), 'intl')
  }
})

test('formats Brazilian thousands and decimals as 1.234,56', () => {
  assert.equal(numberLocale.applyNumberSeparators('1234.56', true, 'pt-BR'), '1.234,56')
  assert.equal(numberLocale.applyNumberSeparators('1234567.8', true, 'pt-BR'), '1.234.567,8')
  assert.equal(numberLocale.applyNumberSeparators('-1234.56', true, 'pt-BR'), '-1.234,56')
  assert.equal(numberLocale.applyNumberSeparators('1234.56', false, 'pt-BR'), '1234,56')
})

test('keeps international formatting for en and zh-CN', () => {
  assert.equal(numberLocale.applyNumberSeparators('1234.56', true, 'intl'), '1,234.56')
  assert.equal(numberLocale.applyNumberSeparators('1234567.8', true, 'intl'), '1,234,567.8')
  assert.equal(numberLocale.applyNumberSeparators('1234.56', false, 'intl'), '1234.56')
})

test('allows an explicit number locale override without changing the default', () => {
  assert.equal(numberLocale.resolveNumberLocaleStyle('en', 'pt-BR'), 'pt-BR')
  assert.equal(numberLocale.resolveNumberLocaleStyle('pt-BR', 'intl'), 'intl')
  assert.equal(
    numberLocale.applyNumberSeparators(
      '1234.56',
      true,
      numberLocale.resolveNumberLocaleStyle('en', 'pt-BR')
    ),
    '1.234,56'
  )
})

test('parses Brazilian formatted values back to canonical numbers', () => {
  assert.equal(numberLocale.stripNumberSeparators('1.234,56', 'pt-BR'), '1234.56')
  assert.equal(numberLocale.stripNumberSeparators('1,234.56', 'intl'), '1234.56')
})
