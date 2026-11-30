import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import { MOODS } from '../app/data/moods.ts'

type MessageTree = { [key: string]: string | MessageTree }

function loadLocale(code: 'es' | 'en'): MessageTree {
  const url = new URL(`../i18n/locales/${code}.json`, import.meta.url)
  return JSON.parse(readFileSync(url, 'utf8')) as MessageTree
}

function flattenKeys(tree: MessageTree, prefix = ''): Record<string, string> {
  const result: Record<string, string> = {}
  for (const [key, value] of Object.entries(tree)) {
    const fullKey = prefix ? `${prefix}.${key}` : key
    if (typeof value === 'string') {
      result[fullKey] = value
    } else if (value && typeof value === 'object') {
      Object.assign(result, flattenKeys(value, fullKey))
    }
  }
  return result
}

function extractPlaceholders(text: string): string[] {
  const variants = text.split('|')
  const first = Array.from(variants[0].matchAll(/\{(\w+)\}/g), (m) => m[1]).sort()
  for (const variant of variants.slice(1)) {
    const next = Array.from(variant.matchAll(/\{(\w+)\}/g), (m) => m[1]).sort()
    assert.deepEqual(next, first, `Inconsistent placeholders across plural forms: ${text}`)
  }
  return first
}

describe('i18n locale catalogues', () => {
  const es = loadLocale('es')
  const en = loadLocale('en')
  const esFlat = flattenKeys(es)
  const enFlat = flattenKeys(en)

  it('keeps identical key sets across Spanish and English', () => {
    assert.deepEqual(Object.keys(esFlat).sort(), Object.keys(enFlat).sort())
  })

  it('has non-empty strings and matching placeholders for every key', () => {
    for (const key of Object.keys(esFlat)) {
      assert.ok(esFlat[key].trim().length > 0, `Empty es value for ${key}`)
      assert.ok(enFlat[key].trim().length > 0, `Empty en value for ${key}`)
      assert.deepEqual(
        extractPlaceholders(esFlat[key]),
        extractPlaceholders(enFlat[key]),
        `Mismatched placeholders for ${key}`
      )
    }
  })

  it('provides localized labels and 3-stanza sample poems for every mood', () => {
    for (const mood of MOODS) {
      for (const [code, flat] of [
        ['es', esFlat],
        ['en', enFlat],
      ] as const) {
        const label = flat[`moods.${mood.id}.label`]
        const fieldState = flat[`moods.${mood.id}.fieldState`]
        const title = flat[`moods.${mood.id}.poem.title`]
        const body = flat[`moods.${mood.id}.poem.body`]
        assert.ok(label, `Missing ${code} label for mood ${mood.id}`)
        assert.ok(fieldState, `Missing ${code} fieldState for mood ${mood.id}`)
        assert.ok(title, `Missing ${code} poem title for mood ${mood.id}`)
        assert.equal(
          body?.split('\n\n').length,
          3,
          `Expected 3 stanzas in ${code} poem for mood ${mood.id}`
        )
      }
    }
  })
})
