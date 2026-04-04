# Capítulo 3: Probabilidad y la Función de Entropía q-aria

## 3.1 Herramientas Probabilísticas

**Definición 3.1.1 (Distribución uniforme).** Pr(x) = 1/|D| para todo x ∈ D.

**Definición 3.1.2 (Variable aleatoria).** Función V: D → I. Esperanza: E[V] = Σ Pr(x)·V(x).

**Lema 3.1.3.** E[1_E] = Pr[E].

**Proposición 3.1.4 (Linealidad de esperanza).** E[ΣVᵢ] = ΣE[Vᵢ]. No requiere independencia.

**Proposición 3.1.5 (Union Bound).** Pr[∪Aᵢ] ≤ ΣPr[Aᵢ].

**Lema 3.1.6 (Markov).** Pr[V ≥ t] ≤ E[V]/t para V ≥ 0.

**Definición 3.1.7 (Varianza).** Var[V] = E[(V - E[V])²].

**Lema 3.1.8 (Chebyshev).** Pr[|V - E[V]| ≥ t] ≤ Var[V]/t².

**Teorema 3.1.12 (Chernoff).** Para X = ΣXᵢ independientes binarias:
- Multiplicativa: Pr[|X - E[X]| > ε·E[X]] < 2exp(-ε²E[X]/3)
- Aditiva: Pr[|X - E[X]| > ε·m] < 2exp(-ε²m/2)

**Lema 3.1.14.** Para m ≠ 0 y G aleatoria uniforme, mG es uniforme sobre F_q^n.

## 3.2 Método Probabilístico

Para demostrar existencia de un código con propiedad P: definir distribución sobre códigos, mostrar Pr[P] > 0.

Técnicas: Sub-propiedad + union bound, o método de la esperanza.

## 3.3 Función de Entropía q-aria

**Definición 3.3.1.** H_q(x) = x·log_q(q-1) - x·log_q(x) - (1-x)·log_q(1-x).

**Definición 3.3.2.** Vol_q(r,n) = Σᵢ₌₀ʳ C(n,i)(q-1)ⁱ.

**Proposición 3.3.3.** Vol_q(pn, n) ≈ q^{H_q(p)·n} (la aproximación mejora con n).

Esta proposición es la herramienta clave que conecta cotas combinatorias con cotas asintóticas.
