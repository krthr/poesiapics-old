import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  analyzeImagePixels,
  DEFAULT_PHOTO_PALETTE,
} from '../app/utils/photoPalette.ts'

function makePixels(
  stops: Array<{ r: number; g: number; b: number; a?: number; count: number }>
): Uint8ClampedArray {
  const total = stops.reduce((sum, s) => sum + s.count, 0)
  const buf = new Uint8ClampedArray(total * 4)
  let offset = 0
  for (const stop of stops) {
    for (let i = 0; i < stop.count; i++) {
      buf[offset++] = stop.r
      buf[offset++] = stop.g
      buf[offset++] = stop.b
      buf[offset++] = stop.a ?? 255
    }
  }
  return buf
}

function hexLuminance(hex: string): number {
  const value = parseInt(hex.slice(1), 16)
  const r = (value >> 16) & 255
  const g = (value >> 8) & 255
  const b = value & 255
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
}

describe('analyzeImagePixels', () => {
  it('returns DEFAULT_PHOTO_PALETTE for fully transparent input', () => {
    const pixels = makePixels([{ r: 200, g: 100, b: 50, a: 0, count: 100 }])
    assert.deepEqual(analyzeImagePixels(pixels), DEFAULT_PHOTO_PALETTE)
  })

  it('uses dark ink and deepens the lifespan bar on high-key snowy photos', () => {
    const pixels = makePixels([
      { r: 238, g: 242, b: 246, count: 500 },
      { r: 210, g: 224, b: 236, count: 400 },
      { r: 175, g: 192, b: 208, count: 200 },
    ])
    const palette = analyzeImagePixels(pixels)
    assert.equal(palette.inkTone, 'dark')
    assert.ok(hexLuminance(palette.colorA) > 0.7)
    assert.ok(hexLuminance(palette.lifespanColorA) < hexLuminance(palette.colorA) - 0.2)
  })

  it('uses light ink and preserves palette on dark chromatic night scenes', () => {
    const pixels = makePixels([
      { r: 184, g: 51, b: 91, count: 350 },
      { r: 37, g: 64, b: 107, count: 450 },
      { r: 18, g: 13, b: 26, count: 500 },
    ])
    const palette = analyzeImagePixels(pixels)
    assert.equal(palette.inkTone, 'light')
    assert.equal(palette.lifespanColorA, palette.colorA)
    assert.equal(palette.lifespanColorC, palette.colorC)
    assert.ok(hexLuminance(palette.colorC) < 0.25)
  })

  it('keeps monochrome B&W images neutral and selects contrast by brightness', () => {
    const darkMono = makePixels([
      { r: 24, g: 24, b: 24, count: 500 },
      { r: 96, g: 96, b: 96, count: 400 },
      { r: 176, g: 176, b: 176, count: 200 },
    ])
    const palette = analyzeImagePixels(darkMono)
    assert.equal(palette.inkTone, 'light')
    assert.notEqual(palette.colorA, palette.colorC)
  })
})
