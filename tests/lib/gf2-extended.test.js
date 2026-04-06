import { describe, it, expect } from 'vitest'
import { allHamming74Codewords, weightDistribution74, computeSyndrome, standardArray74 } from '../../src/courses/coding-theory/lib/gf2'

describe('allHamming74Codewords', () => {
  it('genera exactamente 16 codewords', () => {
    expect(allHamming74Codewords()).toHaveLength(16)
  })

  it('incluye la palabra nula con peso 0', () => {
    const all = allHamming74Codewords()
    const zero = all.find((c) => c.msg === '0000')
    expect(zero).toBeDefined()
    expect(zero.weight).toBe(0)
  })

  it('todas las codewords no nulas tienen peso >= 3', () => {
    const all = allHamming74Codewords()
    all.filter((c) => c.msg !== '0000').forEach((c) => {
      expect(c.weight).toBeGreaterThanOrEqual(3)
    })
  })
})

describe('weightDistribution74', () => {
  it('distribución suma 16', () => {
    const dist = weightDistribution74()
    const total = Object.values(dist).reduce((s, v) => s + v, 0)
    expect(total).toBe(16)
  })

  it('peso 0 tiene exactamente 1 palabra', () => {
    expect(weightDistribution74()[0]).toBe(1)
  })

  it('no hay palabras de peso 1 ni 2', () => {
    const dist = weightDistribution74()
    expect(dist[1] || 0).toBe(0)
    expect(dist[2] || 0).toBe(0)
  })
})

describe('standardArray74', () => {
  it('genera 8 cosets', () => {
    const cosets = standardArray74()
    expect(cosets.length).toBe(8)
  })

  it('primer coset tiene líder nulo', () => {
    const cosets = standardArray74()
    expect(cosets[0].leader).toEqual([0, 0, 0, 0, 0, 0, 0])
  })

  it('cubre 128 vectores distintos', () => {
    const cosets = standardArray74()
    const seen = new Set()
    cosets.forEach((coset) => {
      coset.row.forEach((vec) => seen.add(vec.join('')))
    })
    expect(seen.size).toBe(128)
  })
})

describe('computeSyndrome edge cases', () => {
  it('acepta strings', () => {
    expect(computeSyndrome('0000000')).toEqual([0, 0, 0])
  })

  it('acepta arrays', () => {
    expect(computeSyndrome([0, 0, 0, 0, 0, 0, 0])).toEqual([0, 0, 0])
  })
})
