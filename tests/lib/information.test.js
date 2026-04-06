import { describe, it, expect } from 'vitest'
import {
  binaryEntropy,
  bscCapacity,
  singletonAsymptotic,
  hammingAsymptotic,
  plotkinAsymptotic,
  gilbertVarshamovAsymptotic,
  eliasBassalygoAsymptotic,
} from '../../src/courses/coding-theory/lib/information'

describe('binaryEntropy', () => {
  it('H(0) = 0, H(1) = 0', () => {
    expect(binaryEntropy(0)).toBe(0)
    expect(binaryEntropy(1)).toBe(0)
  })

  it('H(0.5) = 1 (máxima incertidumbre)', () => {
    expect(binaryEntropy(0.5)).toBeCloseTo(1, 10)
  })

  it('es simétrica: H(p) = H(1-p)', () => {
    expect(binaryEntropy(0.3)).toBeCloseTo(binaryEntropy(0.7), 10)
  })
})

describe('bscCapacity', () => {
  it('C(0) = 1 (canal perfecto)', () => {
    expect(bscCapacity(0)).toBe(1)
  })

  it('C(0.5) = 0 (canal inútil)', () => {
    expect(bscCapacity(0.5)).toBeCloseTo(0, 10)
  })

  it('C(p) = 1 - H(p)', () => {
    expect(bscCapacity(0.11)).toBeCloseTo(1 - binaryEntropy(0.11), 10)
  })
})

describe('cotas asintóticas', () => {
  it('todas valen 1 en δ=0', () => {
    const fns = [singletonAsymptotic, hammingAsymptotic, plotkinAsymptotic, gilbertVarshamovAsymptotic, eliasBassalygoAsymptotic]
    for (const fn of fns) {
      expect(fn(0)).toBeCloseTo(1, 5)
    }
  })

  it('valores correctos en δ=0.5', () => {
    expect(singletonAsymptotic(0.5)).toBeCloseTo(0.5, 5)
    expect(plotkinAsymptotic(0.5)).toBeCloseTo(0, 5)
    // GV: 1 - H(0.5) = 1 - 1 = 0
    expect(gilbertVarshamovAsymptotic(0.5)).toBeCloseTo(0, 5)
    // EB: J(0.5) = 0.5 → 1 - H(0.5) = 0
    expect(eliasBassalygoAsymptotic(0.5)).toBeCloseTo(0, 5)
    // Hamming: 1 - H(0.25) ≈ 0.189 (no llega a 0 en δ=0.5)
    expect(hammingAsymptotic(0.5)).toBeGreaterThan(0.1)
  })

  it('ordenamiento: Singleton ≥ Plotkin ≥ Hamming ≥ EB ≥ GV en δ=0.2', () => {
    const d = 0.2
    expect(singletonAsymptotic(d)).toBeGreaterThanOrEqual(plotkinAsymptotic(d))
    expect(plotkinAsymptotic(d)).toBeGreaterThanOrEqual(hammingAsymptotic(d))
    expect(hammingAsymptotic(d)).toBeGreaterThanOrEqual(eliasBassalygoAsymptotic(d))
    expect(eliasBassalygoAsymptotic(d)).toBeGreaterThanOrEqual(gilbertVarshamovAsymptotic(d))
  })

  it('Singleton es lineal: R = 1 - δ', () => {
    expect(singletonAsymptotic(0.3)).toBeCloseTo(0.7, 10)
  })

  it('Plotkin es lineal: R = 1 - 2δ', () => {
    expect(plotkinAsymptotic(0.25)).toBeCloseTo(0.5, 10)
  })
})
