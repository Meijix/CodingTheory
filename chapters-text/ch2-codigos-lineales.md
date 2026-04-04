# Capítulo 2: Códigos Lineales

## 2.1 Grupos y Campos Finitos

**Definición 2.1.1 (Grupo).** (S, ∘) con clausura, asociatividad, identidad e inversos.

**Definición 2.1.2 (Campo).** (S, +, ·) donde (S,+) es grupo conmutativo, (S\{0}, ·) es grupo conmutativo, y · distribuye sobre +.

**Teorema 2.1.3.** Todo campo finito tiene tamaño pˢ (p primo, s ≥ 1).

**Lema 2.1.4.** F_p = ({0,...,p-1}, +_p, ·_p) es un campo. Demostración: inverso multiplicativo por Bézout.

## 2.2 Espacios Vectoriales

**Definición 2.2.2 (Subespacio lineal).** S ⊆ F_q^n cerrado bajo suma y producto escalar.

**Teorema 2.2.7.** Un subespacio de dimensión k tiene: |S| = qᵏ; matriz generatriz G (k×n); matriz de paridad H ((n-k)×n); G·H^T = 0.

## 2.3 Códigos Lineales

**Definición 2.3.1.** C ⊆ F_q^n es lineal si es subespacio de dimensión k. Notación: [n,k,d]_q.

**Proposición 2.3.6.** d = min_{c≠0} wt(c).

**Proposición 2.3.7.** d = menor número de columnas LD de H.

Demostración: Si c tiene peso d con coordenadas no nulas en {i₁,...,i_d}, entonces Hc^T = 0 implica que esas d columnas de H son LD.

## 2.4 Hamming General

**Definición 2.4.1.** Código [2ʳ-1, 2ʳ-r-1, 3]₂ con H_r = columnas = representaciones binarias de 1,...,2ʳ-1.

**Proposición 2.4.2.** d = 3. Demostración: columnas de H_r son todas distintas y no nulas (d ≥ 3); columnas 1,2,3 suman 0 (d ≤ 3).

## 2.5 Decodificación Eficiente

**Algoritmo 2.5.3 (Síndrome para Hamming):**
1. s = H_r · y^T
2. Si s = 0: sin error
3. j = entero(s)
4. Invertir bit j

**Teorema 2.5.1.** Decodificación en O(n log n).

## 2.6 Código Dual

**Definición 2.6.1.** C⊥ = {v : ⟨v,c⟩ = 0 ∀c ∈ C}. Generado por H.

**Definición 2.6.2.** Simplex = dual de Hamming [2ʳ-1, r]₂. Hadamard = [2ʳ, r]₂.

**Proposición 2.6.3.** Distancia 2^(r-1). Toda codeword no nula tiene peso exactamente 2^(r-1).
