/**
 * Aritmética sobre GF(2) — el campo de Galois con 2 elementos.
 */

export function toBinString(num, length) {
  return num.toString(2).padStart(length, '0')
}

export function dotProductMod2(vecA, vecB) {
  let sum = 0
  for (let i = 0; i < vecA.length; i++) {
    sum += parseInt(vecA[i]) * parseInt(vecB[i])
  }
  return sum % 2
}

const HAMMING_74_GENERATOR = [
  [1, 0, 0, 0, 1, 1, 0],
  [0, 1, 0, 0, 1, 0, 1],
  [0, 0, 1, 0, 0, 1, 1],
  [0, 0, 0, 1, 1, 1, 1],
]

export function getHamming74Generator() {
  return HAMMING_74_GENERATOR
}

export function encodeHamming74(msgStr) {
  const m = msgStr.padEnd(4, '0').split('').map(Number)
  return HAMMING_74_GENERATOR[0].map((_, col) =>
    m.reduce((s, mi, row) => (s + mi * HAMMING_74_GENERATOR[row][col]) % 2, 0)
  )
}
