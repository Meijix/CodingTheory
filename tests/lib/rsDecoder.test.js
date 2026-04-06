import { describe, it, expect } from 'vitest'
import { reedSolomonEncode, reedSolomonDecodeBruteForce, hammingDistance } from '../../src/courses/coding-theory/lib/galoisField'

describe('hammingDistance', () => {
  it('distancia entre vectores iguales es 0', () => {
    expect(hammingDistance([1, 2, 3], [1, 2, 3])).toBe(0)
  })

  it('distancia entre vectores completamente distintos', () => {
    expect(hammingDistance([0, 1, 2], [3, 4, 5])).toBe(3)
  })
})

describe('reedSolomonDecodeBruteForce', () => {
  it('decodifica correctamente sin errores', () => {
    const cw = reedSolomonEncode([2, 4], 7)
    const result = reedSolomonDecodeBruteForce(cw, 2, 7)
    expect(result.decoded).toEqual([2, 4])
    expect(result.distance).toBe(0)
    expect(result.correctable).toBe(true)
  })

  it('corrige 1 error', () => {
    const cw = reedSolomonEncode([3, 1], 7)
    const rx = [...cw]
    rx[0] = (rx[0] + 1) % 7 // introduce error
    const result = reedSolomonDecodeBruteForce(rx, 2, 7)
    expect(result.decoded).toEqual([3, 1])
    expect(result.correctable).toBe(true)
  })

  it('corrige 2 errores (radio máximo)', () => {
    const cw = reedSolomonEncode([5, 2], 7)
    const rx = [...cw]
    rx[0] = (rx[0] + 3) % 7
    rx[3] = (rx[3] + 2) % 7
    const result = reedSolomonDecodeBruteForce(rx, 2, 7)
    expect(result.decoded).toEqual([5, 2])
    expect(result.correctable).toBe(true)
  })

  it('falla con más de 2 errores (k=2, n=6, t=2)', () => {
    const cw = reedSolomonEncode([1, 1], 7)
    const rx = [...cw]
    rx[0] = (rx[0] + 1) % 7
    rx[1] = (rx[1] + 2) % 7
    rx[2] = (rx[2] + 3) % 7
    const result = reedSolomonDecodeBruteForce(rx, 2, 7)
    // Con 3 errores, puede fallar O decodificar a la palabra incorrecta
    expect(result.distance).toBeGreaterThan(0)
  })

  it('provee pasos y candidatos', () => {
    const cw = reedSolomonEncode([0, 1], 7)
    const result = reedSolomonDecodeBruteForce(cw, 2, 7)
    expect(result.steps.length).toBeGreaterThanOrEqual(4)
    expect(result.allCandidates.length).toBeGreaterThan(0)
    expect(result.allCandidates[0].distance).toBe(0)
  })
})
