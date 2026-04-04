# Coding Theory — Interactive Educational App

[![Deploy to GitHub Pages](https://github.com/Meijix/CodingTheory/actions/workflows/deploy.yml/badge.svg)](https://github.com/Meijix/CodingTheory/actions/workflows/deploy.yml)

**[Ver la aplicación en vivo](https://meijix.github.io/CodingTheory/)**

Aplicación web educativa e interactiva para un curso de posgrado en **Teoría de Códigos**. Cubre desde los fundamentos de códigos lineales hasta temas avanzados como códigos Reed-Solomon, Hadamard, decodificación local y códigos expansores, todo acompañado de simuladores interactivos y evaluaciones por módulo.

## Contenido

El curso se organiza en 4 módulos progresivos con 10 lecciones, cada una con su evaluación integrada.

### Módulo I — Fundamentos

| # | Tema | Descripción |
|---|------|-------------|
| 1 | Introducción y Modelos de Error | Parámetros (n, k, d), tasa R = k/n, distancia mínima, paradigmas de Shannon y Hamming |
| 2 | Códigos Lineales y Matrices | Subespacios vectoriales sobre F_q, matrices G y H, decodificación por síndrome |

### Módulo II — Límites y Optimalidad

| # | Tema | Descripción |
|---|------|-------------|
| 3 | Límites de Códigos | Cotas de Singleton, Hamming, Plotkin, Elias-Bassalygo y Gilbert-Varshamov |
| 4 | Códigos Algebraicos (MDS) | Reed-Solomon, evaluación polinomial, optimalidad MDS y Berlekamp-Welch |

### Módulo III — Técnicas Avanzadas

| # | Tema | Descripción |
|---|------|-------------|
| 5 | Distancias y Códigos Básicos | Código de paridad, código de repetición, esferas de Hamming |
| 6 | Fundamentos Formales | Definición rigurosa de códigos lineales y distancia relativa |
| 7 | Análisis de Hadamard | Transformada de Hadamard, productos internos sobre F_2^k |
| 8 | Decodificación Local O(1) | Recuperación de bits con 2 lecturas tolerando ruido δ |

### Módulo IV — Frontera Computacional

| # | Tema | Descripción |
|---|------|-------------|
| 9 | Repeat-Accumulate | Enfoque pragmático lineal: repetición, permutación y acumulación |
| 10 | Frontera de Complejidad | Códigos expansores (Sipser-Spielman), codificación y decodificación O(n) |

## Simuladores interactivos

| Simulador | Descripción |
|-----------|-------------|
| **Hamming [7,4]** | Codifica mensajes de 4 bits con la matriz generadora de Hamming en GF(2) |
| **Reed-Solomon** | Evalúa polinomios en múltiples puntos sobre F_7 para generar palabras código |
| **Hadamard** | Visualiza la transformada de Hadamard computando productos internos con todos los vectores de 2^k |
| **Decodificador Local** | Inyecta errores en un código Hadamard y recupera bits individuales con operaciones XOR |
| **Repeat-Accumulate** | Procesa mensajes a través del pipeline repetir → permutar → acumular |
| **Código de Paridad** | Agrega bit de paridad par y detecta errores simples interactivamente |
| **Código de Repetición** | Transmite bits r veces y decodifica por votación mayoritaria |
| **Cota de Singleton** | Sliders interactivos para visualizar k = n − d + 1 |
| **Esfera de Hamming** | Visualiza la cota de empaquetamiento de esferas: 2^k · Σ C(n,i) ≤ 2^n |

## Evaluaciones

Cada lección incluye un quiz interactivo con preguntas de opción múltiple que cubren los conceptos clave, fórmulas y teoremas del módulo. Las respuestas persisten en localStorage.

## Tech Stack

- **React 19** + **Vite** — Dev server con hot reload y lazy loading por capítulo
- **Tailwind CSS v4** — Estilos utilitarios con soporte dark mode (class-based)
- **KaTeX** — Renderizado de fórmulas matemáticas
- **React Router** — Navegación SPA con rutas en español
- **Vitest** + **Testing Library** — Tests unitarios y de componentes
- **lucide-react** — Iconografía
- **GitHub Pages** — Deploy automático via GitHub Actions

## Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- npm (incluido con Node.js)

## Cómo correr el proyecto

```bash
# 1. Clonar el repositorio
git clone https://github.com/Meijix/CodingTheory.git
cd CodingTheory

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`. Los cambios en el código se reflejan automáticamente gracias al hot reload de Vite.

### Comandos disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo con hot reload |
| `npm run build` | Genera el build de producción en `dist/` |
| `npm run preview` | Previsualiza el build de producción localmente |
| `npm test` | Ejecuta todos los tests una vez |
| `npm run test:watch` | Ejecuta los tests en modo watch |
| `npm run lint` | Ejecuta ESLint sobre el código |

## Estructura del proyecto

```
src/
├── main.jsx              # Entry point (BrowserRouter con basename)
├── App.jsx               # Routing con lazy loading y quizzes
├── components/           # Componentes UI reutilizables
│   ├── Layout.jsx        #   Sidebar responsivo + dark mode toggle
│   ├── Quiz.jsx          #   Motor de evaluaciones interactivas
│   ├── TeX.jsx           #   Renderizador KaTeX
│   ├── Chapter.jsx       #   Wrapper de página con título
│   ├── Section.jsx       #   Contenedor tipo tarjeta
│   ├── Proof.jsx         #   Bloque de teorema/lema/proposición
│   ├── Definition.jsx    #   Callout de definición (4 variantes)
│   ├── SimulatorCard.jsx #   Tarjeta para simuladores
│   ├── FormulaBox.jsx    #   Display centrado de fórmulas
│   ├── BitGrid.jsx       #   Array de bits clicable
│   ├── BitInput.jsx      #   Input binario por bit
│   └── ParamSlider.jsx   #   Slider con etiqueta y valor
├── simulators/           # Componentes interactivos autocontenidos
├── lib/                  # Funciones puras (sin React)
│   ├── gf2.js            #   Operaciones GF(2), Hamming [7,4]
│   ├── combinatorics.js  #   nCr, volumen de esfera, cotas
│   ├── galoisField.js    #   Aritmética F_q, Reed-Solomon
│   └── quizData.js       #   Banco de preguntas por módulo
├── content/              # Páginas de capítulos, apéndices y quizzes
├── styles/               # CSS global, Tailwind y dark mode
└── public/
    └── 404.html          # SPA redirect para GitHub Pages
```

## Deploy

El deploy a GitHub Pages es automático via CI/CD en cada push a `main`. El workflow (`.github/workflows/deploy.yml`) ejecuta tests, build y deploy.

## Licencia

MIT
