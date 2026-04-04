# Capítulo 4: Qué Se Puede y No Se Puede Lograr

## 4.1 Cota de Hamming Asintótica

**Proposición 4.1.1.** R ≤ 1 - H_q(δ/2) + o(1).

Demostración: Del Teorema 1.7.2 combinado con Proposición 3.3.3.

## 4.2 Cota de Gilbert-Varshamov

**Teorema 4.2.1.** Para todo q ≥ 2 y 0 ≤ δ < 1-1/q, existe familia con R ≥ 1 - H_q(δ).

### 4.2.1 Construcción Greedy

**Algoritmo 4.2.1:** Empezar con C = ∅. Para cada v ∈ [q]ⁿ: si Δ(v,c) ≥ d para todo c ∈ C, añadir v.

**Lema 4.2.2.** |C| ≥ qⁿ/Vol_q(d-1, n). Demostración: al terminar, las bolas de radio d-1 cubren todo [q]ⁿ.

### 4.2.2 Prueba Probabilística (códigos lineales)

Elegir G aleatoria. Por Lema 3.1.14, mG es uniforme. Pr[wt(mG) < d] ≤ q^{-k-εn}. Por union bound sobre q^k-1 mensajes: Pr[Δ(C) < d] → 0.

## 4.3 Cota de Singleton

**Teorema 4.3.1.** k ≤ n - d + 1. Equivalentemente: R ≤ 1 - δ + 1/n.

Demostración (prefijo): Los q^k prefijos de longitud n-d+1 son distintos (si no, Δ < d). Hay ≤ q^{n-d+1} prefijos.

Independiente del alfabeto. Códigos MDS alcanzan igualdad (Reed-Solomon).

## 4.4 Cota de Plotkin

**Teorema 4.4.1.** Si d > (1-1/q)n: |C| ≤ qd/(qd-(q-1)n). Asintóticamente: R ≤ 1 - (q/(q-1))δ.

**Lema 4.4.3 (Geométrico).** Si ⟨vᵢ,vⱼ⟩ ≤ -ε para vectores unitarios: m ≤ 1+1/ε.

Demostración: 0 ≤ ‖Σvᵢ‖² ≤ m - m(m-1)ε ⟹ m ≤ 1+1/ε.

**Lema 4.4.4 (Mapeo).** Existe f: [q]ⁿ → ℝⁿᵍ con ⟨f(c₁),f(c₂)⟩ = 1 - (q/(q-1))·Δ(c₁,c₂)/n.

Demostración: f(c) = (1/√n)(e_{c₁},...,e_{cₙ}) donde e_σ tiene 1-1/q en coordenada σ y -1/q en las demás.

## 4.5 Panorama R vs δ

| Cota | Tipo | Asintótica (q=2) | Técnica |
|------|------|------------------|---------|
| Singleton | Superior | R ≤ 1-δ | Prefijo |
| Plotkin | Superior | R ≤ 1-2δ | Mapeo geométrico |
| Hamming | Superior | R ≤ 1-H(δ/2) | Empaquetamiento de esferas |
| Elias-Bassalygo | Superior | R ≤ 1-H(J(δ)) | Radio de Johnson |
| Gilbert-Varshamov | Inferior | R ≥ 1-H(δ) | Greedy/probabilístico |

## 4.6 Reed-Solomon

RS[n,k] = {(P(α₁),...,P(αₙ)) : deg P < k} sobre F_q. Distancia d = n-k+1 (MDS).

Demostración: P₁-P₂ no nulo de grado < k tiene ≤ k-1 raíces ⟹ difieren en ≥ n-k+1 posiciones.

## 4.7 Decodificación

Radio: t = ⌊(n-k)/2⌋. ML: O(q^k·n). Berlekamp-Welch: O(n³).

## Preguntas abiertas

- ¿Se puede mejorar GV? (Problema abierto fundamental)
- ¿Existen códigos binarios MDS? (No para n > q+1)
- ¿Se puede decodificar más allá del radio t? (List decoding)
