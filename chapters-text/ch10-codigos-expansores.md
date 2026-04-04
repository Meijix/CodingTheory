# Capítulo 10: Códigos Expansores y la Frontera de Complejidad

## 10.2 Grafos Expansores

**Definición 10.2.1.** Grafo bipartito (α,β)-expansor: para |S| ≤ αn, |Γ(S)| ≥ β·D·|S|.

**Teorema 10.2.2.** Existen expansores explícitos con β → 1 y D = O(1).

## 10.3 Código Expansor

**Definición 10.3.1.** Nodos izquierdos = bits de codeword. Cada nodo derecho impone código interior.

**Teorema 10.3.2.** Con β > 3/4 y distancia interior ≥ β: distancia relativa ≥ α.

Demostración: Soporte S < αn → expansión → muchos vecinos únicos → peso 1 en código interior → contradicción con distancia interior.

## 10.4 Decodificación Lineal

**Algoritmo (Bit-Flipping).** Repetir: decodificar checks locales, invertir bits con mayoría insatisfecha.

**Teorema 10.4.1.** Corrige αn/4 errores en O(n). Errores se reducen por factor constante cada iteración.

## 10.5 Resultado Final

**Teorema 10.5.1 (Sipser-Spielman 1996).** Existen códigos binarios con:
1. R > 0 (tasa constante)
2. δ > 0 (distancia lineal)
3. Codificación O(n)
4. Decodificación O(n)

## 10.6 Fronteras Abiertas

- ¿Capacidad con decodificación lineal? (Polar codes: O(n log n))
- ¿GV explícito con decodificación polinomial?
- Corrección cuántica de errores
