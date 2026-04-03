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
