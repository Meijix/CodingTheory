/**
 * Teoría de la información: entropía, capacidad de canal, cotas asintóticas.
 */

export function binaryEntropy(p) {
  if (p <= 0 || p >= 1) return 0
  return -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p))
}

export function bscCapacity(p) {
  return 1 - binaryEntropy(p)
}

// --- Cotas asintóticas (R vs δ para códigos binarios) ---

export function singletonAsymptotic(delta) {
  return Math.max(0, 1 - delta)
}

export function hammingAsymptotic(delta) {
  if (delta <= 0) return 1
  if (delta / 2 >= 1) return 0
  return Math.max(0, 1 - binaryEntropy(delta / 2))
}

export function plotkinAsymptotic(delta) {
  if (delta > 0.5) return 0
  return Math.max(0, 1 - 2 * delta)
}

export function gilbertVarshamovAsymptotic(delta) {
  if (delta <= 0) return 1
  if (delta >= 0.5) return 0
  return Math.max(0, 1 - binaryEntropy(delta))
}

export function eliasBassalygoAsymptotic(delta) {
  if (delta <= 0) return 1
  if (delta >= 0.5) return 0
  const inner = delta * (1 - delta)
  if (inner < 0) return 0
  const j = 0.5 * (1 - Math.sqrt(1 - 2 * delta))
  if (j <= 0 || j >= 1) return 0
  return Math.max(0, 1 - binaryEntropy(j))
}

export function getAllBoundsCurves(steps = 200) {
  const curves = {
    singleton: [],
    hamming: [],
    plotkin: [],
    gv: [],
    eliasBassalygo: [],
  }

  for (let i = 0; i <= steps; i++) {
    const delta = (i / steps) * 0.5
    curves.singleton.push({ delta, R: singletonAsymptotic(delta) })
    curves.hamming.push({ delta, R: hammingAsymptotic(delta) })
    curves.plotkin.push({ delta, R: plotkinAsymptotic(delta) })
    curves.gv.push({ delta, R: gilbertVarshamovAsymptotic(delta) })
    curves.eliasBassalygo.push({ delta, R: eliasBassalygoAsymptotic(delta) })
  }

  return curves
}
