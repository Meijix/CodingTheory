import { describe, it, expect } from 'vitest'
import { evaluatePolynomialGF, reedSolomonEncode } from '../../src/courses/coding-theory/lib/galoisField'

describe('evaluatePolynomialGF', () => {
  it('evalúa polinomio constante', () => {
    expect(evaluatePolynomialGF([3], 5, 7)).toBe(3)
  })

  it('evalúa polinomio lineal P(x) = 2 + 4x en F_7', () => {
    // P(1) = 2 + 4 = 6
    expect(evaluatePolynomialGF([2, 4], 1, 7)).toBe(6)
    // P(2) = 2 + 8 = 10 mod 7 = 3
    expect(evaluatePolynomialGF([2, 4], 2, 7)).toBe(3)
    // P(3) = 2 + 12 = 14 mod 7 = 0
    expect(evaluatePolynomialGF([2, 4], 3, 7)).toBe(0)
  })

  it('evalúa polinomio cuadrático', () => {
    // P(x) = 1 + x + x^2 en F_5
    // P(2) = 1 + 2 + 4 = 7 mod 5 = 2
    expect(evaluatePolynomialGF([1, 1, 1], 2, 5)).toBe(2)
  })
})

describe('reedSolomonEncode', () => {
  it('genera palabra código RS sobre F_7 con k=2', () => {
    const cw = reedSolomonEncode([2, 4], 7)
    // Evalúa en x = 1,2,3,4,5,6
    expect(cw).toEqual([6, 3, 0, 4, 1, 5])
    expect(cw.length).toBe(6)
  })

  it('distancia mínima RS: al menos n-k+1 diferencias entre dos codewords', () => {
    const cw1 = reedSolomonEncode([0, 1], 7) // P(x) = x
    const cw2 = reedSolomonEncode([1, 1], 7) // P(x) = 1 + x
    // k=2, n=6, d >= n-k+1 = 5
    let diffs = 0
    for (let i = 0; i < cw1.length; i++) {
      if (cw1[i] !== cw2[i]) diffs++
    }
    expect(diffs).toBeGreaterThanOrEqual(5)
  })
})
