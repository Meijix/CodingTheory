/**
 * Funciones combinatorias para cotas y volúmenes de esferas.
 */

export function nCr(n, r) {
  if (r > n) return 0
  if (r === 0 || r === n) return 1
  let res = 1
  for (let i = 1; i <= r; i++) {
    res = res * (n - i + 1) / i
  }
  return res
}

export function hammingSphereVolume(n, t, q = 2) {
  let volume = 0
  for (let i = 0; i <= t; i++) {
    volume += nCr(n, i) * Math.pow(q - 1, i)
  }
  return volume
}

export function hammingBoundMaxWords(n, t) {
  const volume = hammingSphereVolume(n, t)
  return Math.floor(Math.pow(2, n) / volume)
}

export function singletonBoundK(n, d) {
  return Math.max(0, n - d + 1)
}

export function plotkinBoundMaxWords(n, d) {
  if (2 * d > n) return 2 * d / (2 * d - n)
  return Infinity
}

export function gilbertVarshamovMinSize(n, d, q = 2) {
  let vol = 0
  for (let i = 0; i <= d - 2; i++) {
    vol += nCr(n - 1, i) * Math.pow(q - 1, i)
  }
  return Math.ceil(Math.pow(q, n) / vol)
}
