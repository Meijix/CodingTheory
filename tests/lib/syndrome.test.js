import { describe, it, expect } from 'vitest'
import { encodeHamming74, computeSyndrome, syndromeDecode } from '../../src/courses/coding-theory/lib/gf2'

describe('computeSyndrome', () => {
  it('síndrome nulo para palabra código válida', () => {
    const cw = encodeHamming74('1011')
    expect(computeSyndrome(cw)).toEqual([0, 0, 0])
  })

  it('síndrome nulo para palabra nula', () => {
    expect(computeSyndrome([0, 0, 0, 0, 0, 0, 0])).toEqual([0, 0, 0])
  })

  it('síndrome no nulo para palabra con error', () => {
    const cw = encodeHamming74('1000')
    const rx = [...cw]
    rx[3] = 1 - rx[3] // flip bit 3
    const syn = computeSyndrome(rx)
    expect(syn.join('')).not.toBe('000')
  })
})

describe('syndromeDecode', () => {
  it('decodifica correctamente sin error', () => {
    const cw = encodeHamming74('1011')
    const result = syndromeDecode(cw)
    expect(result.errorPos).toBe(-1)
    expect(result.decoded).toEqual([1, 0, 1, 1])
  })

  it('corrige error en cada posición', () => {
    for (let pos = 0; pos < 7; pos++) {
      const msg = '1010'
      const cw = encodeHamming74(msg)
      const rx = [...cw]
      rx[pos] = 1 - rx[pos]

      const result = syndromeDecode(rx)
      expect(result.errorPos).toBe(pos)
      expect(result.decoded.join('')).toBe(msg)
    }
  })

  it('provee pasos de diagnóstico', () => {
    const cw = encodeHamming74('0001')
    const rx = [...cw]
    rx[0] = 1 - rx[0]

    const result = syndromeDecode(rx)
    expect(result.steps.length).toBeGreaterThanOrEqual(4)
    expect(result.steps[0].label).toBe('Palabra recibida')
  })
})
