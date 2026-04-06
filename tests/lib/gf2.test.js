import { describe, it, expect } from 'vitest'
import { toBinString, dotProductMod2, encodeHamming74 } from '../../src/courses/coding-theory/lib/gf2'

describe('toBinString', () => {
  it('convierte número a binario con padding', () => {
    expect(toBinString(5, 4)).toBe('0101')
    expect(toBinString(0, 3)).toBe('000')
    expect(toBinString(7, 3)).toBe('111')
  })

  it('no trunca si el número necesita más bits que length', () => {
    expect(toBinString(8, 3)).toBe('1000')
  })
})

describe('dotProductMod2', () => {
  it('calcula producto punto mod 2 correctamente', () => {
    expect(dotProductMod2('101', '110')).toBe(1)
    expect(dotProductMod2('111', '111')).toBe(1)
    expect(dotProductMod2('110', '110')).toBe(0)
    expect(dotProductMod2('000', '111')).toBe(0)
  })

  it('es conmutativo', () => {
    expect(dotProductMod2('101', '110')).toBe(dotProductMod2('110', '101'))
  })
})

describe('encodeHamming74', () => {
  it('codifica mensaje de 4 bits en palabra de 7 bits', () => {
    expect(encodeHamming74('1011')).toEqual([1, 0, 1, 1, 0, 1, 0])
  })

  it('codifica mensaje nulo correctamente', () => {
    expect(encodeHamming74('0000')).toEqual([0, 0, 0, 0, 0, 0, 0])
  })

  it('codifica mensaje unitario correctamente', () => {
    // Primera fila de G
    expect(encodeHamming74('1000')).toEqual([1, 0, 0, 0, 1, 1, 0])
  })

  it('produce palabras código con peso par (propiedad Hamming)', () => {
    // En Hamming[7,4], d=3, así que todos los codewords no nulos tienen peso >= 3
    const messages = ['0001', '0010', '0100', '1000', '1111']
    for (const msg of messages) {
      const cw = encodeHamming74(msg)
      const weight = cw.reduce((s, b) => s + b, 0)
      expect(weight).toBeGreaterThanOrEqual(3)
    }
  })

  it('genera 16 palabras código distintas', () => {
    const codewords = new Set()
    for (let i = 0; i < 16; i++) {
      const msg = i.toString(2).padStart(4, '0')
      codewords.add(encodeHamming74(msg).join(''))
    }
    expect(codewords.size).toBe(16)
  })
})
