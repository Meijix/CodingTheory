# Laboratorio Interactivo — Ciencias de la Computación

[![Deploy to GitHub Pages](https://github.com/Meijix/CodingTheory/actions/workflows/deploy.yml/badge.svg)](https://github.com/Meijix/CodingTheory/actions/workflows/deploy.yml)

**[Ver la plataforma en vivo](https://meijix.github.io/CodingTheory/)**

Plataforma educativa interactiva para posgrado en ciencias de la computación (PCIC, UNAM). Combina contenido formal con simuladores, visualizaciones y evaluaciones. Actualmente aloja dos cursos completos.

---

## Cursos

### 1. Teoría de Códigos

Basado en *Essential Coding Theory* (Guruswami, Rudra, Sudan). 11 capítulos, 25 simuladores, evaluaciones por módulo.

| Módulo | Capítulos | Temas |
|--------|-----------|-------|
| **I. Fundamentos** | 1–2 | Parámetros (n,k,d), tasa, distancia, Shannon vs Hamming, códigos lineales, matrices G y H, decodificación por síndrome |
| **II. Límites y Optimalidad** | 3–4 | Cotas de Singleton, Hamming, Plotkin, Elias-Bassalygo, Gilbert-Varshamov. Reed-Solomon, MDS, Berlekamp-Welch |
| **III. Técnicas Avanzadas** | 5–8 | Distancias y códigos básicos, fundamentos algebraicos, Hadamard y Fourier, decodificación local y list decoding |
| **IV. Frontera Computacional** | 9–10 | RA, LDPC, turbo codes, belief propagation, códigos expansores, Sipser-Spielman |
| **Evaluaciones** | Tarea 3 | Ejercicios a profundidad con demostraciones |

**Simuladores destacados:** Hamming [7,4] encoder, Reed-Solomon evaluador/decodificador, canal BSC, capacidad de Shannon, distribución de pesos, standard array, calculadora de campos de Galois, algoritmo greedy GV, gráfico de cotas R vs δ.

### 2. Cómputo Distribuido

Basado en *Distributed Computing Through Combinatorial Topology* (Herlihy, Kozlov, Rajsbaum). 16 capítulos + 2 tareas, 11 simuladores + 13 visualizaciones inline.

| Parte | Capítulos | Temas |
|-------|-----------|-------|
| **I. Fundamentos** | 1–3 | Procesos, tareas, fallas, muddy children, ataque coordinado, grafos cromáticos, complejos simpliciales, subdivisiones |
| **II. Tareas Sin Color** | 4–7 | Immediate snapshot, wait-free, k-set agreement, resiliencia bizantina (n≥3f+1), simulación BG |
| **III. Tareas Generales** | 8–11 | Tareas coloreadas, variedades, Sperner, conectividad, **Asynchronous Computability Theorem** |
| **IV. Temas Avanzados** | 12–16 | Renaming, shellability, reducciones coloreadas, loop agreement, subdivisiones de Schlegel |
| **Tareas** | T1–T2 | Grafos de entrada, protocolo con pérdida de mensajes, algoritmo de flores, cumpleaños de Carla, consenso por omisión, ataque coordinado probabilista, k-acuerdo aproximado, La Carta Robada de Poe |

**Simuladores destacados:** Constructor de complejos simpliciales, protocolo de immediate snapshot, imposibilidad del consenso, generales bizantinos, k-set agreement, subdivisión del grafo de protocolo, algoritmo de flores, simulador de Muddy Children, coloración de Sperner, protocolo de renaming.

---

## Características de la plataforma

- **Arquitectura multi-curso** — Cada curso es autocontenido con su propio contenido, simuladores y quizzes
- **Dark mode** — Toggle persistente en localStorage
- **Responsive** — Sidebar colapsable en móvil con hamburger menu
- **Progreso** — Tracking automático de capítulos visitados y quizzes completados
- **Navegación** — Anterior/siguiente entre páginas, índice general por curso, búsqueda Ctrl+K
- **Evaluaciones** — Quizzes de opción múltiple con respuestas persistentes y preguntas de estudio con respuestas colapsables
- **Matemáticas** — Renderizado LaTeX con KaTeX
- **30+ ejemplos animados** — Step-through con navegación por pasos
- **Deploy automático** — GitHub Pages via GitHub Actions (test → build → deploy)

---

## Tech Stack

| Capa | Herramienta |
|------|-------------|
| Build | Vite 8 |
| UI | React 19 |
| Estilos | Tailwind CSS v4 (dark mode class-based) |
| Matemáticas | KaTeX |
| Routing | React Router 7 (lazy loading por capítulo) |
| Iconos | lucide-react |
| Tests | Vitest + Testing Library (64 tests) |
| Deploy | GitHub Pages + GitHub Actions |

## Setup

```bash
git clone https://github.com/Meijix/CodingTheory.git
cd CodingTheory
npm install
npm run dev
```

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo con hot reload |
| `npm run build` | Build de producción en `dist/` |
| `npm test` | Ejecuta todos los tests |
| `npm run lint` | ESLint |

## Estructura del proyecto

```
src/
├── App.jsx                         # Router: / → Landing, /ct/* → CT, /dc/* → DC
├── main.jsx                        # Entry point
├── landing/
│   └── LandingPage.jsx             # Selector de curso
├── platform/                       # Componentes compartidos (24 archivos)
│   ├── components/                 #   Layout, Quiz, TeX, Theorem, Proof,
│   │                               #   Definition, Example, Algorithm, SearchDialog,
│   │                               #   PageNavigation, ProgressBar, ErrorBoundary...
│   ├── hooks/                      #   useProgress, useLocalStorage
│   └── styles/                     #   Tailwind + dark mode overrides
└── courses/
    ├── coding-theory/
    │   ├── course.config.js        # Capítulos, módulos, keywords
    │   ├── content/     (14 files) # Capítulos + IndexPage + QuizPage + Tarea3
    │   ├── simulators/  (25 files) # Simuladores interactivos
    │   └── lib/          (5 files) # gf2, galoisField, combinatorics, information
    └── distributed-computing/
        ├── course.config.js        # 16 capítulos + 2 tareas
        ├── content/     (19 files) # Capítulos + IndexPage + Tarea1 + Tarea2
        ├── simulators/  (11 files) # Simuladores interactivos
        └── lib/          (1 file)  # quizData (43 preguntas, 16 quizzes)
```

### Agregar un nuevo curso

1. Crear `src/courses/<slug>/` con `CourseApp.jsx` y `course.config.js`
2. Agregar contenido, simuladores y lib
3. Agregar lazy import y ruta en `src/App.jsx`
4. Agregar card en `src/landing/LandingPage.jsx`

## Licencia

MIT
