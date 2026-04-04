# Capítulo 7: El Código de Hadamard y Análisis de Fourier

## 7.1 Construcción

**Definición 7.1.1.** C(x)_r = ⟨x,r⟩ mod 2 para todo r ∈ F_2^k. Parámetros: [2^k, k, 2^{k-1}]₂.

## 7.2 Distancia

**Teorema 7.2.1.** Toda codeword no nula tiene peso exactamente 2^{k-1} = n/2.

Demostración: El hiperplano H = {r : ⟨x,r⟩=0} tiene dimensión k-1, así |H|=2^{k-1}. El complemento (donde ⟨x,r⟩=1) también tiene 2^{k-1} elementos.

**Corolario 7.2.2.** Hadamard es equidistante: toda pareja de codewords distintas está a distancia exactamente n/2.

## 7.3 Análisis de Fourier

**Definición 7.3.1 (Walsh-Hadamard).** f̂(s) = (1/2^k) Σ_x f(x)·(-1)^{⟨s,x⟩}.

**Teorema 7.3.2 (Parseval).** Σ f̂(s)² = (1/2^k) Σ f(x)².

## 7.4 Limitaciones

R = k/2^k → 0 exponencialmente. Codificación O(2^k). No es asintóticamente bueno.
