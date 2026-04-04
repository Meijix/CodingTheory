# Capítulo 8: Decodificación Local y List Decoding

## 8.1 Decodificación Local de Hadamard

**Definición 8.1.1 (LDC).** q-query LDC: recupera x_i leyendo q bits de y, con éxito ≥ 2/3 bajo δn errores.

**Teorema 8.1.2.** Hadamard es 2-LDC para δ < 1/4.

Algoritmo: elegir r al azar, computar y[r] ⊕ y[r⊕e_i].

Demostración: Falla solo si e[r]=1 o e[r']=1. Pr[falla] ≤ 2δ < 1/2.

## 8.2 List Decoding

**Definición 8.2.1.** (ρ,L)-list-decodable: |{c∈C : Δ(c,y) ≤ ρn}| ≤ L para toda y.

**Teorema 8.2.2 (Johnson).** Radio de list-decoding: ρ_J = (1-√(1-2δ))/2. Listas polinomiales.

## 8.3 Locally Testable Codes

**Definición 8.3.1.** q-LTC: verifica pertenencia a C con q consultas.

**Proposición 8.3.2.** Hadamard es 3-LTC via test de linealidad (BLR): y[r]⊕y[s] =? y[r⊕s].
