# Coding Theory — Interactive Educational App

Aplicación web educativa e interactiva para un curso de posgrado en **Teoría de Códigos**. Cubre desde los fundamentos de códigos lineales hasta temas avanzados como códigos Reed-Solomon, Hadamard, decodificación local y códigos expansores, todo acompañado de simuladores interactivos.

## Contenido

### Capítulos principales

| # | Tema | Ruta | Descripción |
|---|------|------|-------------|
| 1 | Introducción y Modelos de Error | `/introduccion` | Problema de comunicación, parámetros (n, k, d), tasa R = k/n, distancia mínima, paradigmas de Shannon y Hamming |
| 2 | Códigos Lineales y Matrices | `/lineales` | Subespacios vectoriales sobre F_q, matriz generadora G, codificación c = m·G |
| 3 | Límites de Códigos | `/limites` | Cotas de Singleton, Gilbert-Varshamov y empaquetamiento de esferas |
| 4 | Códigos Algebraicos (MDS) | `/algebraicos` | Códigos Reed-Solomon, rigidez polinomial sobre F_q, evaluación en puntos distintos |

### Apéndices

| # | Tema | Ruta | Descripción |
|---|------|------|-------------|
| A | Distancias y Códigos Básicos | `/distancias` | Código de paridad, código de repetición, esferas de Hamming |
| B | Fundamentos Formales | `/fundamentos` | Definición rigurosa de códigos lineales y distancia relativa |
| C | Análisis de Hadamard | `/hadamard` | Transformada de Hadamard, productos internos sobre F_2^k |
| D | Decodificación Local O(1) | `/decodificacion` | Recuperación de bits con 2 lecturas tolerando ruido δ |
| E | Repeat-Accumulate | `/repeat-accumulate` | Enfoque pragmático lineal: repetición, permutación y acumulación |
| F | Frontera de Complejidad | `/complejidad` | Códigos expansores (Sipser-Spielman), codificación y decodificación O(n) |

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

## Tech Stack

- **React 19** + **Vite** — Dev server con hot reload y lazy loading por capítulo
- **Tailwind CSS v4** — Estilos utilitarios
- **KaTeX** — Renderizado de fórmulas matemáticas
- **React Router** — Navegación con rutas en español
- **Vitest** + **Testing Library** — Tests unitarios y de componentes
- **lucide-react** — Iconografía

## Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- npm (incluido con Node.js)

## Cómo correr el proyecto

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/CodingTheory.git
cd CodingTheory

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`. Los cambios en el código se reflejan automáticamente gracias al hot reload de Vite.

### Otros comandos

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
├── main.jsx              # Entry point
├── App.jsx               # Routing con lazy loading
├── components/           # Componentes UI reutilizables
│   ├── Layout.jsx        #   Sidebar + área principal
│   ├── TeX.jsx           #   Renderizador KaTeX
│   ├── Chapter.jsx       #   Wrapper de página con título
│   ├── Section.jsx       #   Contenedor tipo tarjeta
│   ├── Proof.jsx         #   Bloque de teorema/lema
│   ├── Definition.jsx    #   Callout de definición
│   ├── SimulatorCard.jsx #   Tarjeta para simuladores
│   ├── FormulaBox.jsx    #   Display centrado de fórmulas
│   ├── BitGrid.jsx       #   Array de bits clicable
│   ├── BitInput.jsx      #   Input binario por bit
│   └── ParamSlider.jsx   #   Slider con etiqueta y valor
├── simulators/           # Componentes interactivos autocontenidos
├── lib/                  # Funciones puras (sin React)
│   ├── gf2.js            #   Operaciones GF(2), Hamming [7,4]
│   ├── combinatorics.js  #   nCr, volumen de esfera, cotas
│   └── galoisField.js    #   Aritmética F_q, Reed-Solomon
├── content/              # Páginas de capítulos y apéndices
└── styles/               # CSS global con Tailwind
```

## Licencia

MIT
