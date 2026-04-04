# Capítulo 1: La Pregunta Fundamental

## 1.1 Visión General

El problema central de la teoría de códigos nace de la comunicación sobre canales ruidosos. El ruido corrompe los datos y debemos añadir redundancia para protegerlos.

**Pregunta fundamental (1.1.1):** ¿Cuánta redundancia necesitamos para corregir una cantidad dada de errores?

## 1.2 Definiciones Básicas

**Definición 1.2.1 (Código).** Un código C de longitud n sobre un alfabeto Σ de tamaño q es un subconjunto C ⊆ Σⁿ.

**Definición 1.2.3 (Dimensión).** k = log_q |C|.

**Definición 1.2.4 (Tasa).** R = k/n.

### Ejemplos
- **Código de paridad:** Agrega un bit de paridad. Parámetros: n=k+1, R=k/(k+1).
- **Código de repetición:** Repite cada bit r veces. Parámetros: n=rk, R=1/r.

## 1.3 Corrección de Errores

**Definición 1.3.3 (Distancia de Hamming).** Δ(u,v) = |{i : u_i ≠ v_i}|.

**Definición 1.3.4 (Canal de t-errores).** Función Ch: Σⁿ → Σⁿ con Δ(v, Ch(v)) ≤ t.

**Definición 1.3.5 (Código corrector de t-errores).** Existe decodificador D tal que D(Ch(E(m))) = m para todo m y todo canal de t-errores.

**Definición 1.3.7 (Canal de borrados).** Reemplaza hasta t símbolos con "?".

## 1.4 Distancia Mínima

**Definición 1.4.1.** d = Δ(C) = min_{c₁≠c₂∈C} Δ(c₁, c₂).

**Proposición 1.4.2 (Equivalencia fundamental).** Para un código con distancia d ≥ 2:
1. C tiene distancia d
2. C corrige t = ⌊(d-1)/2⌋ errores
3. C detecta d-1 errores
4. C corrige d-1 borrados

**Demostración:** (1)⇒(2): Si Δ(y,c) ≤ t, para cualquier c' ∈ C: Δ(y,c') ≥ d - t > t por la desigualdad triangular. (1)⇒(3): Si s ≤ d-1 errores transforman c en y, entonces y ∉ C. (1)⇒(4): Con d-1 borrados, las ≥ n-d+1 posiciones restantes determinan c unívocamente.

**Algoritmo 1.4.1 (MLD).** Para cada c ∈ C, calcular Δ(y,c). Retornar el mínimo. Tiempo: O(qᵏ · n).

## 1.5 Código de Hamming

Construcción: (x₁,x₂,x₃,x₄) → (x₁,x₂,x₃,x₄, x₂⊕x₃⊕x₄, x₁⊕x₃⊕x₄, x₁⊕x₂⊕x₄).

**Definición 1.5.1 (Peso de Hamming).** wt(v) = |{i : v_i ≠ 0}|.

**Proposición 1.5.4.** Para cualquier código lineal binario: Δ(C) = min_{c≠0} wt(c).

## 1.6 Cota de Hamming (d=3)

**Definición 1.6.1 (Bola de Hamming).** B(x,e) = {y ∈ [q]ⁿ : Δ(x,y) ≤ e}.

**Teorema 1.6.2.** Para d=3: k ≤ n - log₂(n+1).

**Demostración:** Las 2ᵏ bolas de radio 1 son disjuntas, cada una contiene 1+n puntos. Deben caber en {0,1}ⁿ: 2ᵏ(1+n) ≤ 2ⁿ.

## 1.7 Cota de Hamming Generalizada

**Teorema 1.7.2.** qᵏ · Σᵢ₌₀ᵗ C(n,i)(q-1)ⁱ ≤ qⁿ.

**Definición 1.7.3 (Códigos perfectos).** Códigos que alcanzan igualdad. Solo: Hamming, Golay, triviales.

## 1.8 Familias de Códigos

**Definición 1.8.1.** R(C) = liminf k_i/n_i, δ(C) = liminf d_i/n_i.

Pregunta abierta: ¿Existen códigos asintóticamente buenos (R > 0 y δ > 0)?

## 1.9 Teorema de Shannon

C = 1 - H₂(p) es la capacidad del BSC. R < C ⟹ error → 0. R > C ⟹ error acotado lejos de 0.
