# Capítulo 9: Códigos sobre Grafos — RA, LDPC y Turbo

## 9.2 Repeat-Accumulate

**Definición 9.2.1.** RA: Repeat q veces → Permutación π → Acumulación XOR. Tasa R=1/q.

**Proposición 9.2.2.** RA es lineal. Codificación O(n).

## 9.3 LDPC

**Definición 9.3.1.** Código con H sparse (O(1) unos por fila/columna).

**Definición 9.3.2 (Tanner graph).** Grafo bipartito: nodos variable + nodos check. Arista iff H_{ij}=1.

**Teorema 9.3.3.** LDPC aleatorios alcanzan capacidad de Shannon.

## 9.4 Belief Propagation

Sum-Product algorithm sobre el grafo de Tanner. Complejidad O(n·w) por iteración.
Converge en árboles; heurístico en grafos con ciclos.

## 9.5 Turbo y Concatenación

**Definición 9.5.1 (Turbo).** Dos codificadores convolucionales en paralelo con interleavers.

**Definición 9.5.2 (Concatenación).** C_out ∘ C_in. R = R_out·R_in, δ ≥ δ_out·δ_in.

**Teorema 9.5.3 (Zyablov).** RS exterior + GV interior → códigos binarios explícitos con R>0 y δ>0.
