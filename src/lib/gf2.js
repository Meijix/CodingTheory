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

// --- Hamming [7,4] ---

const HAMMING_74_GENERATOR = [
  [1, 0, 0, 0, 1, 1, 0],
  [0, 1, 0, 0, 1, 0, 1],
  [0, 0, 1, 0, 0, 1, 1],
  [0, 0, 0, 1, 1, 1, 1],
]

// H = [P^T | I_3] donde G = [I_4 | P]
const HAMMING_74_PARITY_CHECK = [
  [1, 1, 0, 1, 1, 0, 0],
  [1, 0, 1, 1, 0, 1, 0],
  [0, 1, 1, 1, 0, 0, 1],
]

export function getHamming74Generator() {
  return HAMMING_74_GENERATOR
}

export function getHamming74ParityCheck() {
  return HAMMING_74_PARITY_CHECK
}

export function encodeHamming74(msgStr) {
  const m = msgStr.padEnd(4, '0').split('').map(Number)
  return HAMMING_74_GENERATOR[0].map((_, col) =>
    m.reduce((s, mi, row) => (s + mi * HAMMING_74_GENERATOR[row][col]) % 2, 0)
  )
}

/**
 * Calcula el síndrome s = H · r^T (mod 2).
 * Retorna array de 3 bits.
 */
export function computeSyndrome(received) {
  const r = typeof received === 'string' ? received.split('').map(Number) : [...received]
  return HAMMING_74_PARITY_CHECK.map((row) =>
    row.reduce((sum, hij, j) => (sum + hij * (r[j] || 0)) % 2, 0)
  )
}

/**
 * Decodifica por síndrome: encuentra la posición del error (si hay uno).
 * Retorna { syndrome, errorPos, corrected, decoded, steps }.
 */
export function syndromeDecode(received) {
  const r = typeof received === 'string' ? received.split('').map(Number) : [...received]
  const syndrome = computeSyndrome(r)
  const syndromeStr = syndrome.join('')

  const steps = []
  steps.push({ label: 'Palabra recibida', value: r.join('') })
  steps.push({ label: 'Síndrome s = H·r^T', value: syndromeStr })

  let errorPos = -1
  if (syndromeStr === '000') {
    steps.push({ label: 'Diagnóstico', value: 'Sin error (síndrome nulo)' })
  } else {
    // Buscar columna de H que coincida con el síndrome
    for (let col = 0; col < 7; col++) {
      const column = HAMMING_74_PARITY_CHECK.map((row) => row[col]).join('')
      if (column === syndromeStr) {
        errorPos = col
        break
      }
    }
    steps.push({
      label: 'Diagnóstico',
      value: errorPos >= 0
        ? `Error en posición ${errorPos} (columna ${errorPos} de H)`
        : 'Patrón de error múltiple (no corregible)',
    })
  }

  const corrected = [...r]
  if (errorPos >= 0) {
    corrected[errorPos] = 1 - corrected[errorPos]
  }
  steps.push({ label: 'Palabra corregida', value: corrected.join('') })

  const decoded = corrected.slice(0, 4)
  steps.push({ label: 'Mensaje decodificado', value: decoded.join('') })

  return { syndrome, errorPos, corrected, decoded, steps }
}

/**
 * Genera todas las 2^k palabras código del Hamming [7,4].
 * Retorna array de { msg, codeword, weight }.
 */
export function allHamming74Codewords() {
  const all = []
  for (let i = 0; i < 16; i++) {
    const msg = toBinString(i, 4)
    const cw = encodeHamming74(msg)
    const weight = cw.reduce((s, b) => s + b, 0)
    all.push({ msg, codeword: cw, weight })
  }
  return all
}

/**
 * Distribución de pesos: cuántas codewords tienen peso w.
 */
export function weightDistribution74() {
  const all = allHamming74Codewords()
  const dist = {}
  for (const { weight } of all) {
    dist[weight] = (dist[weight] || 0) + 1
  }
  return dist
}

/**
 * Genera el standard array (tabla de cosets) para Hamming [7,4].
 * Cada fila = un coset, liderado por el vector de menor peso.
 */
export function standardArray74() {
  const codewords = allHamming74Codewords().map((c) => c.codeword)
  const n = 7
  const total = 1 << n // 128
  const used = new Set()
  codewords.forEach((cw) => used.add(cw.join('')))

  const cosets = [{ leader: [0, 0, 0, 0, 0, 0, 0], row: codewords }]

  for (let w = 1; w <= 3 && used.size < total; w++) {
    for (let i = 0; i < total && used.size < total; i++) {
      const vec = toBinString(i, n).split('').map(Number)
      if (vec.reduce((s, b) => s + b, 0) !== w) continue
      const key = vec.join('')
      if (used.has(key)) continue

      const row = codewords.map((cw) =>
        cw.map((b, j) => (b + vec[j]) % 2)
      )
      let valid = true
      for (const r of row) {
        if (used.has(r.join(''))) { valid = false; break }
      }
      if (!valid) continue

      row.forEach((r) => used.add(r.join('')))
      cosets.push({ leader: vec, row })
    }
  }
  return cosets
}
