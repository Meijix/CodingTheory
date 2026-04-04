/**
 * Aritmética sobre campos finitos F_q para códigos algebraicos.
 */

export function evaluatePolynomialGF(coefficients, x, q) {
  let result = 0
  let xPow = 1
  for (const coeff of coefficients) {
    result = (result + coeff * xPow) % q
    xPow = (xPow * x) % q
  }
  return ((result % q) + q) % q
}

export function reedSolomonEncode(coefficients, q) {
  const codeword = []
  for (let x = 1; x < q; x++) {
    codeword.push(evaluatePolynomialGF(coefficients, x, q))
  }
  return codeword
}

/**
 * Distancia de Hamming entre dos arrays (funciona para F_q).
 */
export function hammingDistance(a, b) {
  let d = 0
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) d++
  }
  return d
}

/**
 * Decodificación por fuerza bruta (Maximum Likelihood) de RS sobre F_q.
 * Enumera todos los q^k posibles mensajes, codifica cada uno, y elige
 * el codeword más cercano a `received`.
 *
 * Retorna { decoded, codeword, distance, allCandidates, steps }.
 */
export function reedSolomonDecodeBruteForce(received, k, q) {
  const n = q - 1
  const t = Math.floor((n - k) / 2) // radio de corrección

  let bestDist = Infinity
  let bestMsg = null
  let bestCw = null
  const candidates = []

  // Enumerar todos los q^k mensajes posibles
  const total = Math.pow(q, k)
  for (let i = 0; i < total; i++) {
    // Convertir índice a vector de coeficientes en F_q
    const coeffs = []
    let tmp = i
    for (let j = 0; j < k; j++) {
      coeffs.push(tmp % q)
      tmp = Math.floor(tmp / q)
    }

    const cw = reedSolomonEncode(coeffs, q)
    const dist = hammingDistance(cw, received)

    candidates.push({ coeffs: [...coeffs], codeword: cw, distance: dist })

    if (dist < bestDist) {
      bestDist = dist
      bestMsg = coeffs
      bestCw = cw
    }
  }

  // Ordenar por distancia para la visualización
  candidates.sort((a, b) => a.distance - b.distance)

  const steps = []
  steps.push({ label: 'Palabra recibida', value: received.join(', ') })
  steps.push({ label: 'Parámetros', value: `RS[${n}, ${k}] sobre F_${q}, radio t = ${t}` })
  steps.push({ label: 'Candidatos evaluados', value: `${total} polinomios` })
  steps.push({
    label: 'Mejor coincidencia',
    value: `P(x) = ${bestMsg.map((c, i) => i === 0 ? c : `${c}x${i > 1 ? `^${i}` : ''}`).join(' + ')} (dist = ${bestDist})`,
  })

  const success = bestDist <= t
  steps.push({
    label: 'Resultado',
    value: success
      ? `Corrección exitosa (${bestDist} ≤ ${t} errores)`
      : `Falla: ${bestDist} errores excede radio t = ${t}`,
  })

  return {
    decoded: bestMsg,
    codeword: bestCw,
    distance: bestDist,
    correctable: success,
    radius: t,
    allCandidates: candidates.slice(0, 10), // top 10 para visualización
    steps,
  }
}
