import { describe, it, expect } from 'vitest'
import {
  nCr,
  hammingSphereVolume,
  hammingBoundMaxWords,
  singletonBoundK,
} from '../../src/courses/coding-theory/lib/combinatorics'

describe('nCr', () => {
  it('calcula coeficientes binomiales básicos', () => {
    expect(nCr(5, 0)).toBe(1)
    expect(nCr(5, 5)).toBe(1)
    expect(nCr(5, 2)).toBe(10)
    expect(nCr(10, 3)).toBe(120)
  })

  it('retorna 0 cuando r > n', () => {
    expect(nCr(3, 5)).toBe(0)
  })

  it('cumple simetría: C(n,k) = C(n, n-k)', () => {
    expect(nCr(10, 3)).toBe(nCr(10, 7))
    expect(nCr(8, 2)).toBe(nCr(8, 6))
  })
})

describe('hammingSphereVolume', () => {
  it('calcula volumen de esfera binaria', () => {
    // Vol(7,1) = C(7,0) + C(7,1) = 1 + 7 = 8
    expect(hammingSphereVolume(7, 1)).toBe(8)
  })

  it('volumen con t=0 es 1', () => {
    expect(hammingSphereVolume(10, 0)).toBe(1)
  })
})

describe('hammingBoundMaxWords', () => {
  it('Hamming [7,4,3]: floor(128/8) = 16', () => {
    expect(hammingBoundMaxWords(7, 1)).toBe(16)
  })
})

describe('singletonBoundK', () => {
  it('calcula cota de Singleton', () => {
    expect(singletonBoundK(7, 3)).toBe(5)
    expect(singletonBoundK(15, 5)).toBe(11)
  })

  it('retorna 0 cuando d > n', () => {
    expect(singletonBoundK(5, 7)).toBe(0)
  })
})
