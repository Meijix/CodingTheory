export const quizCh1 = [
  {
    question: 'En un código $(n, k, d)_q$, ¿qué representa la tasa $R$?',
    options: [
      '$R = d/n$',
      '$R = k/n$',
      '$R = n/k$',
      '$R = (n - k)/n$',
    ],
    answer: 1,
    explanation: 'La tasa $R = k/n$ mide la eficiencia del código: la fracción de símbolos que son información útil.',
  },
  {
    question: '¿Cuál es la condición sobre la distancia mínima $d$ para corregir $t$ errores?',
    options: [
      '$d \\geq t$',
      '$d \\geq t + 1$',
      '$d \\geq 2t + 1$',
      '$d \\geq 2t$',
    ],
    answer: 2,
    explanation: 'Se necesita $d \\geq 2t + 1$ para que las esferas de Hamming de radio $t$ alrededor de cada palabra código sean disjuntas.',
  },
  {
    question: 'En el modelo estocástico de Shannon para un BSC con probabilidad de error $p$, ¿cuál es la capacidad del canal?',
    options: [
      '$C = 1 - p$',
      '$C = H_2(p)$',
      '$C = 1 - H_2(p)$',
      '$C = p \\log_2(p)$',
    ],
    answer: 2,
    explanation: 'La capacidad del canal binario simétrico es $C = 1 - H_2(p)$, donde $H_2$ es la entropía binaria.',
  },
  {
    question: '¿Cuál es la diferencia fundamental entre el modelo de Shannon y el de Hamming?',
    options: [
      'Shannon usa códigos lineales y Hamming no',
      'Shannon modela ruido probabilístico y Hamming modela un adversario determinista',
      'Shannon corrige errores y Hamming solo los detecta',
      'No hay diferencia, son equivalentes',
    ],
    answer: 1,
    explanation: 'Shannon asume ruido aleatorio (BSC), mientras que Hamming asume un adversario que elige los peores $t$ bits para corromper.',
  },
  {
    question: '¿Qué significa la redundancia $r$ de un código?',
    options: [
      '$r = k$, el número de bits de información',
      '$r = d$, la distancia mínima',
      '$r = n - k$, los símbolos extra de protección',
      '$r = n$, la longitud total',
    ],
    answer: 2,
    explanation: 'La redundancia $r = n - k$ son los símbolos adicionales que se añaden para proteger contra errores.',
  },
  {
    question: 'Para detectar $s$ errores (sin corregirlos), la distancia mínima debe satisfacer:',
    options: [
      '$d \\geq s$',
      '$d \\geq s + 1$',
      '$d \\geq 2s + 1$',
      '$d \\geq 2s$',
    ],
    answer: 1,
    explanation: 'La detección requiere $d \\geq s + 1$: si hay $s$ errores, la palabra recibida no coincide con ninguna palabra código.',
  },
]

export const quizCh2 = [
  {
    question: '¿Qué propiedad fundamental define un código lineal?',
    options: [
      'Tiene distancia mínima mayor que 1',
      'Es un subespacio vectorial de $\\mathbb{F}_q^n$',
      'Usa polinomios para codificar',
      'Tiene tasa $R > 1/2$',
    ],
    answer: 1,
    explanation: 'Un código lineal $[n,k,d]_q$ es un subespacio vectorial de dimensión $k$ en $\\mathbb{F}_q^n$.',
  },
  {
    question: 'Si $G$ es la matriz generadora y $m$ el mensaje, ¿cómo se obtiene la palabra código?',
    options: [
      '$c = G \\cdot m$',
      '$c = m \\cdot G$',
      '$c = G + m$',
      '$c = G^T \\cdot m$',
    ],
    answer: 1,
    explanation: 'La codificación es $c = m \\cdot G$, donde $m \\in \\mathbb{F}_q^k$ y $G \\in \\mathbb{F}_q^{k \\times n}$.',
  },
  {
    question: '¿Qué propiedad tiene el síndrome $s = H \\cdot r^T$ en la decodificación?',
    options: [
      'Depende solo de la palabra código enviada',
      'Depende del mensaje original',
      'Depende solo del patrón de error',
      'Es siempre cero',
    ],
    answer: 2,
    explanation: 'Como $s = H \\cdot r^T = H \\cdot (c + e)^T = H \\cdot e^T$, el síndrome depende solo del error $e$.',
  },
  {
    question: 'Para un código lineal, ¿cuál es la relación entre distancia mínima y peso mínimo?',
    options: [
      '$d(C) = 2 \\cdot w_{\\min}(C)$',
      '$d(C) = w_{\\min}(C) - 1$',
      '$d(C) = w_{\\min}(C)$',
      'No hay relación directa',
    ],
    answer: 2,
    explanation: 'Para códigos lineales, $d(C) = \\min_{c \\neq 0} w(c)$ porque $d(x,y) = w(x-y)$ y $x-y \\in C$.',
  },
  {
    question: 'Si $G = [I_k \\mid P]$ es la forma sistemática, ¿cuál es la matriz de paridad $H$?',
    options: [
      '$H = [P \\mid I_{n-k}]$',
      '$H = [-P^T \\mid I_{n-k}]$',
      '$H = [I_{n-k} \\mid P^T]$',
      '$H = [I_k \\mid -P]$',
    ],
    answer: 1,
    explanation: 'La relación fundamental es $G \\cdot H^T = 0$, lo que se cumple con $H = [-P^T \\mid I_{n-k}]$.',
  },
  {
    question: 'El código de Hamming $[7,4,3]$ puede:',
    options: [
      'Corregir 2 errores',
      'Corregir 1 error y detectar 2',
      'Solo detectar errores, no corregir',
      'Corregir 3 errores',
    ],
    answer: 1,
    explanation: 'Con $d=3$, puede corregir $t = \\lfloor(3-1)/2\\rfloor = 1$ error. También detecta hasta 2 errores.',
  },
]

export const quizCh3 = [
  {
    question: '¿Qué establece la cota de Singleton?',
    options: [
      '$k \\geq n - d + 1$',
      '$k \\leq n - d + 1$',
      '$k \\leq n/d$',
      '$k = d$',
    ],
    answer: 1,
    explanation: 'La cota de Singleton dice $k \\leq n - d + 1$. Los códigos que alcanzan la igualdad se llaman MDS.',
  },
  {
    question: '¿Qué es un código MDS (Maximum Distance Separable)?',
    options: [
      'Un código con $d = n$',
      'Un código que alcanza la igualdad en la cota de Singleton: $d = n - k + 1$',
      'Un código que alcanza la igualdad en la cota de Hamming',
      'Un código con tasa $R = 1$',
    ],
    answer: 1,
    explanation: 'Un código MDS satisface $d = n - k + 1$, la máxima distancia posible para sus parámetros. Reed-Solomon es MDS.',
  },
  {
    question: '¿Qué tipo de cota es Gilbert-Varshamov?',
    options: [
      'Una cota superior sobre la tasa',
      'Una cota inferior que demuestra existencia de buenos códigos',
      'Una cota sobre la complejidad de decodificación',
      'Una cota exacta para códigos binarios',
    ],
    answer: 1,
    explanation: 'GV es una cota inferior: prueba por argumento greedy que existen códigos con cierta tasa y distancia.',
  },
  {
    question: 'La cota de Hamming (sphere packing) dice que:',
    options: [
      'Las esferas de radio $t$ alrededor de palabras código deben cubrir todo $\\mathbb{F}_q^n$',
      'Las esferas de radio $t$ alrededor de palabras código caben dentro de $\\mathbb{F}_q^n$',
      'La distancia mínima es igual al radio de la esfera',
      'El número de palabras código es ilimitado',
    ],
    answer: 1,
    explanation: 'La cota de Hamming establece que $|C| \\cdot V(n,t) \\leq q^n$: las esferas disjuntas deben caber en el espacio.',
  },
  {
    question: '¿Qué código es un ejemplo de código perfecto?',
    options: [
      'Reed-Solomon',
      'Código de repetición',
      'Hamming $[7,4,3]$',
      'Código de paridad',
    ],
    answer: 2,
    explanation: 'Hamming $[7,4,3]$ es perfecto: las esferas de radio 1 cubren exactamente todo $\\mathbb{F}_2^7$.',
  },
  {
    question: '¿Cuándo es aplicable la cota de Plotkin?',
    options: [
      'Cuando $d < n/4$',
      'Cuando $d > n/2$',
      'Siempre',
      'Solo para códigos binarios perfectos',
    ],
    answer: 1,
    explanation: 'Plotkin aplica cuando $d > n/2$ (alta distancia relativa) y establece $|C| \\leq 2d/(2d-n)$.',
  },
]

export const quizCh4 = [
  {
    question: 'En un código Reed-Solomon, ¿cómo se interpreta el mensaje $m = (m_0, \\ldots, m_{k-1})$?',
    options: [
      'Como una matriz generadora',
      'Como coeficientes de un polinomio $P_m(x)$ de grado $< k$',
      'Como bits de paridad',
      'Como posiciones de error',
    ],
    answer: 1,
    explanation: 'El mensaje se codifica como $P_m(x) = m_0 + m_1 x + \\cdots + m_{k-1} x^{k-1}$.',
  },
  {
    question: '¿Cuál es la distancia mínima de un código Reed-Solomon $\\text{RS}[n,k]$?',
    options: [
      '$d = k$',
      '$d = n - k$',
      '$d = n - k + 1$',
      '$d = n/2$',
    ],
    answer: 2,
    explanation: 'RS alcanza la cota de Singleton: $d = n - k + 1$, por lo que es un código MDS.',
  },
  {
    question: '¿Por qué Reed-Solomon logra distancia $d = n - k + 1$?',
    options: [
      'Porque usa matrices de Vandermonde',
      'Porque un polinomio no nulo de grado $< k$ tiene a lo más $k-1$ raíces',
      'Porque opera sobre $\\mathbb{F}_2$',
      'Porque replica cada bit $n$ veces',
    ],
    answer: 1,
    explanation: 'Si dos polinomios de grado $< k$ coinciden en más de $k-1$ puntos, son iguales. Por tanto, dos palabras código distintas difieren en al menos $n - (k-1) = n - k + 1$ posiciones.',
  },
  {
    question: '¿Cuántos errores puede corregir un código $\\text{RS}[n,k]$?',
    options: [
      '$t = n - k + 1$',
      '$t = k/2$',
      '$t = \\lfloor (n-k)/2 \\rfloor$',
      '$t = n/2$',
    ],
    answer: 2,
    explanation: 'El radio de corrección es $t = \\lfloor(d-1)/2\\rfloor = \\lfloor(n-k)/2\\rfloor$.',
  },
  {
    question: '¿Cuál es la complejidad del algoritmo de Berlekamp-Welch para decodificar Reed-Solomon?',
    options: [
      '$O(q^k)$ — exponencial',
      '$O(n^3)$ — polinomial',
      '$O(n)$ — lineal',
      '$O(n \\log n)$ — cuasi-lineal',
    ],
    answer: 1,
    explanation: 'Berlekamp-Welch reduce la decodificación a un sistema lineal resoluble en $O(n^3)$, mucho mejor que la fuerza bruta $O(q^k)$.',
  },
  {
    question: '¿Cuál de estas NO es una aplicación real de Reed-Solomon?',
    options: [
      'Códigos QR',
      'Comunicación con sondas espaciales',
      'Protocolo TCP/IP',
      'CDs y DVDs',
    ],
    answer: 2,
    explanation: 'TCP/IP usa checksums simples, no Reed-Solomon. RS se usa extensamente en QR, CDs, DVDs y comunicación espacial.',
  },
]

export const quizAppA = [
  {
    question: 'El código de paridad agrega un bit tal que la suma de todos los bits es:',
    options: [
      'Impar',
      'Par (0 en $\\mathbb{F}_2$)',
      'Igual al primer bit',
      'Aleatoria',
    ],
    answer: 1,
    explanation: 'El bit de paridad par hace que $\\sum b_i \\equiv 0 \\pmod{2}$, permitiendo detectar un número impar de errores.',
  },
  {
    question: '¿Cuál es la distancia mínima del código de paridad?',
    options: [
      '$d = 1$',
      '$d = 2$',
      '$d = 3$',
      '$d = n$',
    ],
    answer: 1,
    explanation: 'Con $d = 2$ puede detectar 1 error pero no corregir ninguno ($t = \\lfloor(2-1)/2\\rfloor = 0$).',
  },
  {
    question: 'En el código de repetición con factor $r$, ¿cómo se decodifica?',
    options: [
      'Se toma el primer bit',
      'Se hace XOR de todos los bits',
      'Se aplica votación por mayoría',
      'Se toma el último bit',
    ],
    answer: 2,
    explanation: 'El decodificador de votación mayoritaria elige el valor que aparece más veces entre las $r$ copias.',
  },
  {
    question: '¿Cuántos errores corrige un código de repetición con $r = 5$?',
    options: [
      '1 error',
      '2 errores',
      '3 errores',
      '5 errores',
    ],
    answer: 1,
    explanation: 'Con $r = 5$, $d = 5$, corrige $t = \\lfloor(5-1)/2\\rfloor = 2$ errores por votación mayoritaria.',
  },
  {
    question: 'La cota de empaquetamiento de esferas (Hamming bound) establece que:',
    options: [
      '$2^k \\cdot \\sum_{i=0}^{t} \\binom{n}{i} \\leq 2^n$',
      '$2^k \\cdot \\sum_{i=0}^{t} \\binom{n}{i} \\geq 2^n$',
      '$2^k \\geq 2^n$',
      '$\\binom{n}{t} \\leq 2^k$',
    ],
    answer: 0,
    explanation: 'Las esferas de radio $t$ alrededor de las $2^k$ palabras código deben caber en el espacio $\\mathbb{F}_2^n$.',
  },
]

export const quizAppB = [
  {
    question: 'Formalmente, un código se define como una función:',
    options: [
      '$C: \\{0,1\\}^n \\to \\{0,1\\}^k$',
      '$C: \\{0,1\\}^k \\to \\{0,1\\}^n$',
      '$C: \\mathbb{R}^k \\to \\mathbb{R}^n$',
      '$C: \\{0,1\\}^k \\to \\{0,1\\}^k$',
    ],
    answer: 1,
    explanation: 'El código mapea mensajes de $k$ bits a palabras código de $n$ bits, con $n > k$.',
  },
  {
    question: '¿Qué es la distancia relativa $\\delta$ de un código?',
    options: [
      '$\\delta = d \\cdot n$',
      '$\\delta = k/n$',
      '$\\delta = d/n$',
      '$\\delta = n/d$',
    ],
    answer: 2,
    explanation: 'La distancia relativa $\\delta = d/n$ normaliza la distancia mínima respecto a la longitud del código.',
  },
  {
    question: 'Un código con distancia relativa $\\delta$ garantiza que para todo $x \\neq y$:',
    options: [
      '$C(x)$ y $C(y)$ difieren en exactamente $\\delta n$ posiciones',
      '$C(x)$ y $C(y)$ difieren en al menos $\\delta n$ posiciones',
      '$C(x)$ y $C(y)$ difieren en a lo más $\\delta n$ posiciones',
      '$C(x) = C(y)$',
    ],
    answer: 1,
    explanation: 'La distancia relativa es un mínimo: todo par de palabras código distintas difiere en al menos $\\delta n$ coordenadas.',
  },
  {
    question: '¿Por qué es importante que $\\delta > 0$ asintóticamente?',
    options: [
      'Garantiza tasa $R = 1$',
      'Permite corregir una fracción constante de errores conforme $n \\to \\infty$',
      'Reduce la complejidad de codificación a $O(1)$',
      'Elimina la necesidad de redundancia',
    ],
    answer: 1,
    explanation: 'Si $\\delta > 0$ cuando $n \\to \\infty$, el código tolera $\\Omega(n)$ errores, no solo una cantidad fija.',
  },
]

export const quizAppC = [
  {
    question: 'En el código de Hadamard, ¿cómo se calcula $C(x)_r$?',
    options: [
      '$C(x)_r = x + r$',
      '$C(x)_r = \\langle x, r \\rangle = \\sum x_i r_i \\pmod{2}$',
      '$C(x)_r = x \\cdot r$ en $\\mathbb{R}$',
      '$C(x)_r = \\max(x_i, r_i)$',
    ],
    answer: 1,
    explanation: 'Hadamard evalúa el producto interno $\\langle x, r \\rangle \\pmod{2}$ para cada vector $r \\in \\mathbb{F}_2^k$.',
  },
  {
    question: '¿Cuál es la longitud de una palabra código Hadamard para un mensaje de $k$ bits?',
    options: [
      '$k$',
      '$2k$',
      '$2^k$',
      '$k^2$',
    ],
    answer: 2,
    explanation: 'Se evalúa el producto interno con cada uno de los $2^k$ vectores $r \\in \\mathbb{F}_2^k$.',
  },
  {
    question: '¿Cuál es la distancia entre cualquier par de palabras código distintas en Hadamard?',
    options: [
      '$n/4$',
      '$n/2$',
      '$n$',
      'Varía según el par',
    ],
    answer: 1,
    explanation: 'Para $x \\neq 0$, $\\Pr_r[\\langle x, r \\rangle = 0] = 1/2$, por lo que todo par difiere en exactamente $n/2 = 2^{k-1}$ posiciones.',
  },
  {
    question: '¿Cuál es la tasa $R$ del código de Hadamard?',
    options: [
      '$R = 1/2$',
      '$R = k/2^k$ (exponencialmente baja)',
      '$R = 1 - 1/k$',
      '$R = 1$',
    ],
    answer: 1,
    explanation: 'Con $n = 2^k$ y dimensión $k$, la tasa $R = k/2^k$ tiende a 0. Hadamard sacrifica tasa por máxima distancia relativa.',
  },
  {
    question: '¿Por qué $\\Pr_r[\\langle x, r \\rangle = 0] = 1/2$ cuando $x \\neq 0$?',
    options: [
      'Porque $r$ se elige de una distribución normal',
      'Porque exactamente la mitad de los vectores $r$ satisfacen $\\langle x, r \\rangle = 0$ cuando $x \\neq 0$',
      'Porque se usa corrección de errores',
      'Porque $x$ tiene peso par',
    ],
    answer: 1,
    explanation: 'Si $x \\neq 0$, el conjunto $\\{r : \\langle x, r \\rangle = 0\\}$ es un subespacio de codimensión 1, con $2^{k-1}$ elementos de $2^k$ posibles.',
  },
]

export const quizAppD = [
  {
    question: '¿Cuántas lecturas necesita el decodificador local de Hadamard para recuperar un bit $x_i$?',
    options: [
      '1 lectura',
      '2 lecturas',
      '$k$ lecturas',
      '$n$ lecturas',
    ],
    answer: 1,
    explanation: 'El decodificador local lee solo 2 posiciones: $C(x)_r$ y $C(x)_{r + e_i}$, y calcula su XOR.',
  },
  {
    question: '¿Cuál es la identidad clave de la decodificación local de Hadamard?',
    options: [
      '$\\langle x, r \\rangle + \\langle x, r + e_i \\rangle = r_i$',
      '$\\langle x, r \\rangle \\oplus \\langle x, r + e_i \\rangle = x_i$',
      '$\\langle x, r \\rangle \\cdot \\langle x, e_i \\rangle = x_i$',
      '$\\langle x, r \\rangle = x_i$ para todo $r$',
    ],
    answer: 1,
    explanation: 'Por linealidad: $\\langle x, r \\rangle \\oplus \\langle x, r + e_i \\rangle = \\langle x, e_i \\rangle = x_i$.',
  },
  {
    question: '¿Qué significa que un código sea "localmente decodificable"?',
    options: [
      'Se puede decodificar solo en un dispositivo local',
      'Se puede recuperar cualquier bit del mensaje leyendo un número sublineal de bits de la palabra código',
      'La decodificación es local en tiempo $O(1)$',
      'Solo se decodifica el primer bit',
    ],
    answer: 1,
    explanation: 'Un LDC permite recuperar $x_i$ leyendo $O(1)$ posiciones de la palabra código (posiblemente corrupta).',
  },
  {
    question: '¿Cómo tolera ruido el decodificador local?',
    options: [
      'Ignora las posiciones corruptas',
      'Repite la lectura hasta acertar',
      'Elige $r$ al azar y toma voto mayoritario de múltiples intentos',
      'Lee toda la palabra código',
    ],
    answer: 2,
    explanation: 'Se repite con distintos $r$ aleatorios. Si la fracción de errores es $< 1/4$, la mayoría de intentos dan la respuesta correcta.',
  },
]

export const quizAppE = [
  {
    question: '¿Cuáles son las etapas del codificador Repeat-Accumulate?',
    options: [
      'Permutar → Repetir → Sumar',
      'Repetir → Permutar → Acumular (suma prefija mod 2)',
      'Codificar → Intercalar → Decodificar',
      'Multiplicar por $G$ → Sumar paridad',
    ],
    answer: 1,
    explanation: 'RA repite cada bit $q$ veces, aplica una permutación aleatoria y luego acumula con XOR acumulativo.',
  },
  {
    question: '¿Qué problema del código Hadamard resuelve Repeat-Accumulate?',
    options: [
      'La baja distancia mínima',
      'La longitud exponencial ($n = 2^k$) que hace la codificación ineficiente',
      'La falta de linealidad',
      'La imposibilidad de decodificar',
    ],
    answer: 1,
    explanation: 'Hadamard tiene tasa $k/2^k \\to 0$. RA logra buena tasa con codificación y decodificación en tiempo lineal.',
  },
  {
    question: '¿Cuál es la complejidad de codificación de Repeat-Accumulate?',
    options: [
      '$O(n^3)$',
      '$O(n^2)$',
      '$O(n)$ — lineal',
      '$O(2^n)$ — exponencial',
    ],
    answer: 2,
    explanation: 'Cada etapa (repetición, permutación, acumulación) es lineal en $n$, por lo que el codificador total es $O(n)$.',
  },
  {
    question: '¿Qué función cumple la permutación en el codificador RA?',
    options: [
      'Ordena los bits de mayor a menor',
      'Distribuye las copias repetidas para evitar errores en ráfaga',
      'Elimina redundancia',
      'Calcula la paridad',
    ],
    answer: 1,
    explanation: 'La permutación aleatoria esparce las copias de cada bit, mejorando la robustez contra errores correlacionados.',
  },
]

export const quizAppF = [
  {
    question: '¿Cuál es la pregunta central de la frontera de complejidad en teoría de códigos?',
    options: [
      '¿Existe un código con $d = n$?',
      '¿Se puede tener codificación y decodificación eficientes con buena distancia simultáneamente?',
      '¿Es posible una tasa $R > 1$?',
      '¿Se puede decodificar sin conocer el código?',
    ],
    answer: 1,
    explanation: 'El desafío es combinar tiempo lineal $O(n)$ para codificar y decodificar con distancia relativa positiva $\\delta > 0$.',
  },
  {
    question: '¿Qué son los códigos expansores (Expander Codes)?',
    options: [
      'Códigos basados en polinomios de grado creciente',
      'Códigos construidos sobre grafos bipartitos altamente conexos (expansores)',
      'Códigos que expanden el alfabeto de $\\mathbb{F}_2$ a $\\mathbb{F}_q$',
      'Códigos con longitud variable',
    ],
    answer: 1,
    explanation: 'Los códigos de Sipser-Spielman usan grafos bipartitos expansores para lograr $O(n)$ en codificación y decodificación.',
  },
  {
    question: '¿Qué logran los códigos expansores de Sipser-Spielman?',
    options: [
      'Tasa $R = 1$ con distancia $d = n$',
      'Codificación $O(n)$, decodificación $O(n)$ y distancia relativa $\\delta > 0$',
      'Corrección de cualquier número de errores',
      'Decodificación en $O(1)$ consultas',
    ],
    answer: 1,
    explanation: 'Es la primera construcción explícita que combina las tres propiedades: eficiencia lineal + buena distancia.',
  },
  {
    question: 'Antes de los códigos expansores, ¿cuál era el trade-off típico?',
    options: [
      'Códigos con buena distancia tenían decodificación polinomial pero no lineal',
      'No existían códigos con $\\delta > 0$',
      'Solo existían códigos sobre $\\mathbb{R}$',
      'La codificación siempre era exponencial',
    ],
    answer: 0,
    explanation: 'Reed-Solomon tiene $O(n^3)$ con Berlekamp-Welch; Hadamard tiene buena distancia pero tasa exponencialmente baja. Los expansores resolvieron ambos problemas.',
  },
]

/* ═══════════════════════════════════════════════════════════════
   Quiz — Tarea 3: organizado por ejercicio con retroalimentación
   detallada para reforzar las ideas clave de cada sección.
   ═══════════════════════════════════════════════════════════════ */

// ── Ejercicio 1: Desigualdad Triangular ──
export const quizTarea3_ej1 = [
  {
    question: '¿Cuál es la estrategia central de la demostración de la desigualdad triangular para Hamming?',
    options: [
      'Demostrar la desigualdad para el vector completo usando normas',
      'Probar $\\delta(x_i, y_i) \\leq \\delta(x_i, z_i) + \\delta(z_i, y_i)$ coordenada a coordenada y luego sumar',
      'Usar inducción sobre la longitud $n$ del vector',
      'Aplicar la desigualdad de Cauchy-Schwarz',
    ],
    answer: 1,
    explanation: 'La prueba descompone la distancia en $n$ indicadoras $\\delta$ independientes. Si la desigualdad vale para cada coordenada, al sumar se hereda para la distancia total. Esto funciona porque $\\Delta(x,y) = \\sum_i \\delta(x_i, y_i)$.',
  },
  {
    question: 'Si $x_i \\neq y_i$, ¿por qué necesariamente $\\delta(x_i, z_i) + \\delta(z_i, y_i) \\geq 1$?',
    options: [
      'Porque $z_i$ siempre es diferente de $x_i$ y de $y_i$',
      'Porque $\\delta$ siempre devuelve 1',
      'Porque $z_i$ no puede ser igual a $x_i$ y a $y_i$ simultáneamente cuando $x_i \\neq y_i$',
      'Porque la función $\\delta$ es convexa',
    ],
    answer: 2,
    explanation: 'Si $x_i \\neq y_i$, el símbolo $z_i$ coincide con a lo más uno de ellos. Al menos una de las dos $\\delta$ vale 1, haciendo la suma $\\geq 1$. Este es el argumento clave del Caso 2.',
  },
  {
    question: '¿Cuándo ocurre igualdad estricta $\\Delta(x,y) = \\Delta(x,z) + \\Delta(z,y)$?',
    options: [
      'Nunca, la desigualdad siempre es estricta',
      'Solo cuando $z = x$ o $z = y$',
      'Cuando $z$ está "entre" $x$ e $y$: en cada coordenada donde $x_i \\neq y_i$, $z_i$ coincide con exactamente uno de ellos',
      'Solo en alfabetos binarios',
    ],
    answer: 2,
    explanation: 'La igualdad ocurre cuando $z$ es un "punto intermedio": para cada coordenada de diferencia entre $x$ y $y$, $z$ da un paso hacia uno de ellos sin retroceder. Es análogo a que un punto esté en el segmento entre otros dos.',
  },
  {
    question: '¿La demostración de la desigualdad triangular requiere que el alfabeto sea binario ($q = 2$)?',
    options: [
      'Sí, usa que $\\delta$ solo toma valores 0 y 1',
      'Sí, necesita la operación XOR',
      'No, el argumento funciona para cualquier alfabeto $\\Sigma$ porque solo usa que $z_i$ no puede ser igual a dos símbolos distintos',
      'No, pero requiere que $q$ sea primo',
    ],
    answer: 2,
    explanation: 'El argumento clave ("$z_i$ no puede ser igual a $x_i$ y $y_i$ si son distintos") es puramente combinatorio. No se usa aritmética sobre $\\Sigma$, solo igualdad/desigualdad de símbolos.',
  },
  {
    question: '¿Qué propiedades, además de la desigualdad triangular, necesita $\\Delta$ para ser una métrica?',
    options: [
      'Solo no-negatividad',
      'No-negatividad, identidad de indiscernibles ($\\Delta(x,y)=0 \\iff x=y$), y simetría',
      'Subaditividad y homogeneidad',
      'Completitud y compacidad',
    ],
    answer: 1,
    explanation: 'Una métrica requiere 4 axiomas: $\\Delta \\geq 0$, $\\Delta(x,y) = 0 \\iff x = y$, $\\Delta(x,y) = \\Delta(y,x)$, y la desigualdad triangular. Todas se verifican directamente para Hamming.',
  },
]

// ── Ejercicio 2: Perforación y Extensión ──
export const quizTarea3_ej2 = [
  {
    question: 'Al perforar un código $(n, k, d)_q$ eliminando una coordenada, ¿por qué no se pierde ninguna palabra código (el tamaño $q^k$ se mantiene)?',
    options: [
      'Porque las palabras son todas distintas en las coordenadas restantes',
      'Porque con $d \\geq 2$, ningún par de palabras difiere solo en la coordenada eliminada, así que no hay colisiones',
      'Porque la eliminación de una coordenada siempre preserva el tamaño',
      'Porque se agregan palabras nuevas para compensar',
    ],
    answer: 1,
    explanation: 'Dos palabras colapsarían solo si su única diferencia estuviera en la coordenada eliminada (distancia 1). Como $d \\geq 2$, toda pareja difiere en al menos 2 posiciones. Al quitar una, sigue habiendo diferencia.',
  },
  {
    question: '¿Por qué se elige específicamente una coordenada $j$ donde el par de distancia mínima difiere?',
    options: [
      'Es la única coordenada que se puede eliminar',
      'Para garantizar que la nueva distancia mínima sea exactamente $d-1$ (no más), ya que el par testigo baja de $d$ a $d-1$',
      'Porque las demás coordenadas son irrelevantes',
      'Para maximizar la tasa del código resultante',
    ],
    answer: 1,
    explanation: 'Si eligiéramos una posición donde $c_1$ y $c_2$ coinciden, su distancia no cambiaría, pero necesitamos un testigo concreto de que $d-1$ se alcanza. La elección estratégica nos da $d\' \\leq d-1$, y como toda distancia baja a lo más en 1, también $d\' \\geq d-1$.',
  },
  {
    question: 'En la extensión por bit de paridad, ¿por qué es necesario que $d$ sea par para que la equivalencia $(n,k,d) \\iff (n-1,k,d-1)$ funcione?',
    options: [
      'Porque solo los campos de característica 2 admiten paridad',
      'Porque si $d$ fuera impar, $d-1$ sería par y agregar paridad no aumentaría la distancia',
      'Porque los códigos binarios solo existen con distancia par',
      'Porque la perforación solo funciona con $d$ par',
    ],
    answer: 1,
    explanation: 'La extensión sube distancias impares a pares (el salto $d-1 \\to d$). Si $d$ fuera impar, el código pequeño tendría $d-1$ par, y agregar paridad no lo cambiaría porque ya es par. La técnica explota el salto impar$\\to$par.',
  },
  {
    question: '¿Por qué el bit de paridad fuerza que todas las distancias sean pares?',
    options: [
      'Porque duplica cada bit',
      'Porque fuerza peso par en toda palabra, y $\\Delta(x,y) = \\text{wt}(x \\oplus y)$ también tiene peso par (XOR de dos vectores de peso par)',
      'Porque elimina las palabras de peso impar',
      'Porque las distancias pares son siempre menores',
    ],
    answer: 1,
    explanation: 'Cada palabra $c$ satisface $\\sum c_i \\equiv 0 \\pmod{2}$ (peso par). Para dos palabras $x, y$ de peso par, $x \\oplus y$ también tiene peso par (se verifica coordenada a coordenada con el bit de paridad). Como $\\Delta(x,y) = \\text{wt}(x \\oplus y)$, la distancia es par.',
  },
  {
    question: 'Si perforamos Hamming $[7,4,3]$, ¿qué parámetros obtenemos y qué capacidad de corrección pierde?',
    options: [
      '$[6,4,2]$: detecta 1 error pero ya no corrige ninguno',
      '$[6,3,3]$: mantiene corrección de 1 error',
      '$[6,4,3]$: no cambia nada',
      '$[7,3,4]$: corrige 1 error más',
    ],
    answer: 0,
    explanation: 'Perforar da $[6,4,2]$. Con $d=2$ solo se detecta 1 error ($d \\geq s+1$ con $s=1$) pero no se corrige ninguno ($t = \\lfloor(2-1)/2\\rfloor = 0$). Se sacrifica corrección por un bit menos de longitud.',
  },
]

// ── Ejercicio 3: Construcción sobre F₃ ──
export const quizTarea3_ej3 = [
  {
    question: '¿Por qué el código $(4, 2, 3)$ sobre $\\mathbb{F}_3$ es especial?',
    options: [
      'Es el código más corto posible',
      'Alcanza la cota de Singleton ($d = n - k + 1 = 3$), por lo que es MDS',
      'Tiene la máxima tasa posible',
      'Es el único código sobre $\\mathbb{F}_3$',
    ],
    answer: 1,
    explanation: 'Un código MDS (Maximum Distance Separable) alcanza la igualdad en la cota de Singleton: $d = n - k + 1$. Esto significa que tiene la máxima distancia posible para su longitud y dimensión. No se puede pedir más protección sin aumentar $n$ o reducir $k$.',
  },
  {
    question: 'Con $G = [I_2 \\mid P]$, ¿por qué es problemático elegir $P = \\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$ (columnas iguales)?',
    options: [
      'Porque la matriz no es cuadrada',
      'Porque $P$ debe ser la identidad',
      'Porque el mensaje $(1,2)$ produce la palabra $(1,2,0,0)$ de peso 2, violando $d = 3$',
      'Porque $G$ no tendría rango 2',
    ],
    answer: 2,
    explanation: 'Si las columnas de $P$ son iguales (linealmente dependientes), existe un mensaje cuya imagen en las coordenadas de redundancia es $(0,0)$. Concretamente: $1 \\cdot (1,1) + 2 \\cdot (1,1) = (0,0)$ mod 3, dando una palabra de peso 2. La independencia lineal de las columnas de $P$ es esencial.',
  },
  {
    question: '¿Cuántas palabras código tiene este código y cuántas son no nulas?',
    options: [
      '$3^4 = 81$ palabras, 80 no nulas',
      '$2^2 = 4$ palabras, 3 no nulas',
      '$3^2 = 9$ palabras, 8 no nulas',
      '$3^4 - 1 = 80$ palabras, todas no nulas',
    ],
    answer: 2,
    explanation: 'Con $k = 2$ y $q = 3$, hay $q^k = 3^2 = 9$ mensajes posibles y por tanto 9 palabras código. El mensaje $(0,0)$ produce la palabra nula, así que 8 son no nulas. Para verificar $d = 3$, basta comprobar que las 8 no nulas tienen peso $\\geq 3$.',
  },
  {
    question: '¿Qué condición algebraica deben cumplir las columnas de $P$ para lograr $d = 3$?',
    options: [
      'Deben ser ortogonales',
      'Deben sumar el vector cero',
      'Cada columna debe ser no nula, y cualquier par de columnas (junto con las de $I_k$) debe ser linealmente independiente',
      'Deben ser permutaciones una de la otra',
    ],
    answer: 2,
    explanation: 'Para $d = 3$ en un código lineal, cualquier conjunto de $d-1 = 2$ columnas de $H$ (o equivalentemente de $[I \\mid P]$) debe ser linealmente independiente. Esto requiere que cada columna de $P$ sea no nula y que no haya dos columnas proporcionales.',
  },
  {
    question: 'En el código construido con $P = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix}$, ¿cuál es el peso de la palabra asociada al mensaje $(1,1)$?',
    options: [
      '$\\text{wt} = 4$',
      '$\\text{wt} = 2$',
      '$\\text{wt} = 3$: la palabra es $(1,1,2,0)$',
      '$\\text{wt} = 1$',
    ],
    answer: 2,
    explanation: '$(1,1) \\cdot G = (1, 1, 1\\cdot1 + 1\\cdot1, 1\\cdot1 + 1\\cdot2) = (1, 1, 2, 0) \\pmod{3}$. El peso es 3 (tres coordenadas no nulas). El 0 en la última posición no viola nada porque el peso global sigue siendo $\\geq d = 3$.',
  },
]

// ── Ejercicio 4: Matrices de Comprobación ──
export const quizTarea3_ej4 = [
  {
    question: 'Si $G$ genera las palabras código y $H$ las verifica, ¿cuál es la relación algebraica fundamental entre ambas?',
    options: [
      '$G \\cdot H = I$',
      '$G + H = 0$',
      '$G \\cdot H^T = \\mathbf{0}$: toda palabra de $C$ está en el espacio nulo de $H$',
      '$\\det(G) = \\det(H)$',
    ],
    answer: 2,
    explanation: '$G$ genera el subespacio $C$ (imagen de $G$) y $H$ define las restricciones (espacio nulo de $H$). La condición $G \\cdot H^T = 0$ asegura que ambas describen el mismo código: toda combinación de filas de $G$ satisface las ecuaciones de $H$.',
  },
  {
    question: '¿Por qué $H$ tiene dimensión $(n-k) \\times n$ en lugar de $k \\times n$?',
    options: [
      'Porque es la transpuesta de $G$',
      'Porque $G$ tiene $k$ filas (generadores) y $H$ necesita $n - k$ ecuaciones independientes para definir el mismo subespacio de dimensión $k$ dentro de $\\mathbb{F}_q^n$',
      'Porque $H$ codifica el mensaje dual',
      'Es una convención arbitraria',
    ],
    answer: 1,
    explanation: 'Un subespacio de dimensión $k$ en $\\mathbb{F}_q^n$ se define por exactamente $n - k$ restricciones lineales independientes. $G$ da la perspectiva "constructiva" ($k$ generadores) y $H$ la perspectiva "restrictiva" ($n-k$ ecuaciones). Son complementarios: $k + (n-k) = n$.',
  },
  {
    question: 'Dada $H = \\begin{pmatrix} 0&0&0&1&1&1&1 \\\\ 0&1&1&0&0&1&1 \\\\ 1&0&1&0&1&0&1 \\end{pmatrix}$, ¿cómo se determina que $d = 3$?',
    options: [
      'Calculando el determinante de $H$',
      'Buscando el mínimo número de columnas linealmente dependientes: ninguna es cero ($d > 1$), no hay dos iguales ($d > 2$), pero las columnas 2, 4, 6 suman cero ($d = 3$)',
      'Contando las filas de $H$',
      'Sumando todas las columnas',
    ],
    answer: 1,
    explanation: '$d$ es el mínimo número de columnas de $H$ que son linealmente dependientes. Las 7 columnas son los binarios del 1 al 7 (todos distintos y no nulos), así que $d > 2$. Las columnas 2 (010), 4 (100) y 6 (110) suman 000, dando $d = 3$. Este es el código de Hamming $[7,4,3]$.',
  },
  {
    question: '¿Qué tiene de especial que las columnas de $H$ del Hamming $[7,4,3]$ sean exactamente los 7 binarios no nulos de longitud 3?',
    options: [
      'Hace que el código sea cíclico',
      'Garantiza que el código sea perfecto: las esferas de radio 1 cubren todo $\\mathbb{F}_2^7$ sin solapamiento',
      'Hace que $G = H$',
      'Solo es una coincidencia numérica',
    ],
    answer: 1,
    explanation: 'Al incluir todos los vectores no nulos de $\\mathbb{F}_2^3$ como columnas, se maximiza $n$ para el rango de $H$. Esto produce un código perfecto: $|C| \\cdot V(7,1) = 2^4 \\cdot 8 = 128 = 2^7$. Las esferas de radio 1 empaquetan exactamente todo el espacio.',
  },
  {
    question: 'Para derivar $H = [-P^T \\mid I_{n-k}]$ desde $G = [I_k \\mid P]$, ¿qué paso algebraico es clave?',
    options: [
      'Calcular la inversa de $G$',
      'Imponer $G \\cdot H^T = 0$, expandir el producto de bloques y despejar $A = -P^T$ eligiendo $B = I_{n-k}$',
      'Transponer $G$ directamente',
      'Aplicar Gram-Schmidt a las filas de $G$',
    ],
    answer: 1,
    explanation: 'Con $H = [A \\mid B]$, la condición $[I_k \\mid P][A^T; B^T] = A^T + PB^T = 0$ se resuelve eligiendo $B = I_{n-k}$ (rango completo garantizado), lo que da $A^T = -P$ y por tanto $A = -P^T$. Es álgebra lineal directa.',
  },
]

// ── Ejercicio 5: Cota de Griesmer ──
export const quizTarea3_ej5 = [
  {
    question: '¿Qué ventaja tiene la cota de Griesmer sobre la cota de Singleton para códigos binarios?',
    options: [
      'Griesmer es más fácil de calcular',
      'Griesmer es más fuerte: para $(n, 4, 5)_2$, Singleton dice $n \\geq 8$ pero Griesmer dice $n \\geq 11$',
      'Singleton no aplica a códigos binarios',
      'Griesmer funciona para cualquier $q$ y Singleton solo para $q = 2$',
    ],
    answer: 1,
    explanation: 'Griesmer explota la estructura binaria (divisiones sucesivas por 2), produciendo cotas más ajustadas que Singleton. El ejemplo $(n,4,5)_2$ es dramático: Griesmer dice $n \\geq 5+3+2+1 = 11$ vs. Singleton $n \\geq 8$. Griesmer puede demostrar imposibilidades que Singleton no detecta.',
  },
  {
    question: '¿Por qué se puede poner una palabra de peso mínimo $d$ como primera fila de $G$?',
    options: [
      'Porque $G$ siempre tiene una fila de peso $d$ en la forma estándar',
      'Porque existe $c \\in C$ con $\\text{wt}(c) = d$ (por definición de $d$), y por el Teorema de Extensión de la Base se puede completar a una base de $C$',
      'Porque se puede restar filas hasta obtener peso $d$',
      'Porque la primera fila es siempre la de menor peso',
    ],
    answer: 1,
    explanation: 'En códigos lineales, $d = \\min_{c \\neq 0} \\text{wt}(c)$, así que existe $c$ con peso exactamente $d$. Como $c \\neq 0$, es linealmente independiente. El Teorema de Extensión de la Base permite completar $\\{c\\}$ a una base de $C$, formando $G$ con $c$ como primera fila.',
  },
  {
    question: '¿Cómo se obtiene la cota $d\' \\geq \\lceil d/2 \\rceil$ para el código residual?',
    options: [
      'Aplicando Singleton al código residual',
      'Sumando las desigualdades $\\text{wt}(x) \\geq d$ y $\\text{wt}(x + c) \\geq d$ (donde $c$ invierte los primeros $d$ bits) para obtener $2\\,\\text{wt}(x\') \\geq d$',
      'Dividiendo la distancia original por 2',
      'Perforando $d$ veces consecutivas',
    ],
    answer: 1,
    explanation: 'El truco clave: $x \\in C$ y $x + c \\in C$ dan dos cotas. Al sumar: $\\text{wt}(y) + \\text{wt}(x\') + (d - \\text{wt}(y)) + \\text{wt}(x\') \\geq 2d$. Los términos $\\text{wt}(y)$ se cancelan, dejando $2\\,\\text{wt}(x\') \\geq d$, es decir $\\text{wt}(x\') \\geq \\lceil d/2 \\rceil$.',
  },
  {
    question: '¿Por qué sumar $x + c$ (donde $c = (1\\ldots1, 0\\ldots0)$) invierte exactamente los primeros $d$ bits de $x$?',
    options: [
      'Porque $c$ es la identidad en $\\mathbb{F}_2$',
      'Porque en $\\mathbb{F}_2$: $\\text{XOR}$ con 1 invierte ($0 \\oplus 1 = 1$, $1 \\oplus 1 = 0$) y $\\text{XOR}$ con 0 preserva ($0 \\oplus 0 = 0$, $1 \\oplus 0 = 1$)',
      'Porque la suma modular siempre invierte bits',
      'Porque $c$ es ortogonal a $x$',
    ],
    answer: 1,
    explanation: 'En $\\mathbb{F}_2$, sumar 1 a un bit lo invierte (complementa) y sumar 0 lo deja igual. Como $c$ tiene $d$ unos seguidos de ceros, $x + c$ invierte los primeros $d$ bits y preserva los últimos $n-d$. Así $\\text{wt}(y + 1\\ldots1) = d - \\text{wt}(y)$.',
  },
  {
    question: '¿Cuál es la cota de Griesmer para un código binario $(n, 4, 5)$?',
    options: [
      '$n \\geq 5 + 3 + 2 + 1 = 11$',
      '$n \\geq 5 + 3 + 2 + 2 = 12$',
      '$n \\geq 5 + 4 + 3 + 2 = 14$',
      '$n \\geq 5 + 5 + 5 + 5 = 20$',
    ],
    answer: 0,
    explanation: '$\\sum_{i=0}^{3} \\lceil 5/2^i \\rceil = \\lceil 5/1 \\rceil + \\lceil 5/2 \\rceil + \\lceil 5/4 \\rceil + \\lceil 5/8 \\rceil = 5 + 3 + 2 + 1 = 11$. Como $10 < 11$, un código binario $(10, 4, 5)$ no puede existir. Singleton solo daría $n \\geq 8$, insuficiente para detectar esta imposibilidad.',
  },
]

// Combinado para retrocompatibilidad
export const quizTarea3 = [
  ...quizTarea3_ej1,
  ...quizTarea3_ej2,
  ...quizTarea3_ej3,
  ...quizTarea3_ej4,
  ...quizTarea3_ej5,
]

// Registry for dynamic loading by QuizPage
export const quizRegistry = {
  'quiz-introduccion': { title: 'Quiz — Cap. 1: Introducción y Modelos de Error', questions: quizCh1 },
  'quiz-lineales': { title: 'Quiz — Cap. 2: Códigos Lineales y Matrices', questions: quizCh2 },
  'quiz-limites': { title: 'Quiz — Cap. 3: Límites de Códigos', questions: quizCh3 },
  'quiz-algebraicos': { title: 'Quiz — Cap. 4: Códigos Algebraicos (MDS)', questions: quizCh4 },
  'quiz-distancias': { title: 'Quiz — Apéndice A: Distancias y Códigos Básicos', questions: quizAppA },
  'quiz-fundamentos': { title: 'Quiz — Apéndice B: Fundamentos Formales', questions: quizAppB },
  'quiz-hadamard': { title: 'Quiz — Apéndice C: Análisis de Hadamard', questions: quizAppC },
  'quiz-decodificacion': { title: 'Quiz — Apéndice D: Decodificación Local', questions: quizAppD },
  'quiz-repeat-accumulate': { title: 'Quiz — Apéndice E: Repeat-Accumulate', questions: quizAppE },
  'quiz-complejidad': { title: 'Quiz — Apéndice F: Frontera de Complejidad', questions: quizAppF },
  'quiz-tarea3': { title: 'Quiz — Tarea 3: Ejercicios', questions: quizTarea3 },
}
