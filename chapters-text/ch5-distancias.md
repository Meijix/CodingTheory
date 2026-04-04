# Capítulo 5: Métricas de Distancia y Códigos Clásicos

## 5.1 La Distancia de Hamming como Métrica

**Definición 5.1.1 (Métrica).** d: X×X → R≥0 con: (1) d(x,y)=0 iff x=y, (2) d(x,y)=d(y,x), (3) d(x,z) ≤ d(x,y)+d(y,z).

**Proposición 5.1.2.** Hamming es métrica. Demostración: la desigualdad triangular se cumple porque si x_i ≠ z_i, entonces x_i ≠ y_i o y_i ≠ z_i.

## 5.2 Peso de Hamming

**Definición 5.2.1.** wt(x) = |{i : x_i ≠ 0}|.

**Proposición 5.2.2.** Δ(x,y) = wt(x-y).

**Proposición 5.2.3.** wt(x+y) = wt(x) + wt(y) - 2|supp(x)∩supp(y)| (binario).

## 5.3 Código de Paridad

**Definición 5.3.1.** [k+1, k, 2]₂. Añade bit de paridad.

**Proposición 5.3.2.** d=2. Detecta errores impares. H = (1,1,...,1).

## 5.4 Código de Repetición

**Definición 5.4.1.** [r, 1, r]₂. Repite r veces.

**Proposición 5.4.2.** Corrige t=(r-1)/2 errores por voto mayoritario.

## 5.5 Geometría de Esferas

**Definición 5.5.1.** Vol_q(t,n) = Σᵢ₌₀ᵗ C(n,i)(q-1)ⁱ.

**Proposición 5.5.2.** q^k · Vol_q(t,n) ≤ q^n. Igualdad = código perfecto.
