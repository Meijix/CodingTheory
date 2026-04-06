const quizCh01 = [
  { question: '¿Qué es un protocolo wait-free?', options: ['Un protocolo que no usa espera activa', 'Un protocolo que funciona aunque fallen todos los procesos excepto uno', 'Un protocolo donde ningún proceso espera por otro', 'Un protocolo sin bloqueo'], answer: 1, explanation: 'Wait-free tolera hasta $n-1$ fallas: cada proceso termina en finitos pasos propios.' },
  { question: '¿Por qué el ataque coordinado es imposible?', options: ['Los generales no confían entre sí', 'La comunicación no confiable impide confirmar el último mensaje', 'Se necesitan más de 2 generales', 'Es NP-completo'], answer: 1, explanation: 'Por inducción: quien envía el último mensaje no sabe si fue recibido, reduciendo rondas necesarias hasta 0.' },
  { question: 'En el enfoque topológico, ¿qué representa un complejo simplicial?', options: ['El código del protocolo', 'La red de comunicación', 'Todas las vistas locales posibles de los procesos', 'El grafo de dependencias'], answer: 2, explanation: 'Un complejo simplicial congela todas las combinaciones de vistas locales, formando un objeto geométrico estático.' },
]

const quizCh02 = [
  { question: 'En un grafo cromático para 2 procesos, ¿qué representa una arista?', options: ['Un canal de comunicación', 'Una configuración donde ambos procesos coexisten', 'Un mensaje enviado', 'Un error de comunicación'], answer: 1, explanation: 'Una arista conecta dos vértices (vistas) que pueden coexistir: una configuración posible del sistema.' },
  { question: '¿Qué es un carrier map $\\Delta$ en una tarea $(\\mathcal{I}, \\mathcal{O}, \\Delta)$?', options: ['Una función de hash', 'Una función que asigna a cada entrada el conjunto de salidas legales', 'Un protocolo de comunicación', 'Una métrica de distancia'], answer: 1, explanation: '$\\Delta(\\sigma)$ dice qué salidas son válidas para la configuración de entrada $\\sigma$.' },
  { question: 'Para 2 procesos, ¿cuándo es resoluble una tarea?', options: ['Siempre', 'Cuando existe un mapa simplicial de una subdivisión de $\\mathcal{I}$ a $\\mathcal{O}$ portado por $\\Delta$', 'Solo si hay consenso', 'Solo en modelo síncrono'], answer: 1, explanation: 'El teorema de solubilidad para 2 procesos: existe $r$ y mapa simplicial $\\delta: \\text{Div}^r(\\mathcal{I}) \\to \\mathcal{O}$ portado por $\\Delta$.' },
]

const quizCh03 = [
  { question: '¿Qué es un complejo simplicial abstracto?', options: ['Un grafo dirigido', 'Una familia de conjuntos finitos cerrada bajo subconjuntos', 'Una matriz de adyacencia', 'Un espacio vectorial'], answer: 1, explanation: 'Si $\\sigma \\in K$ y $\\tau \\subseteq \\sigma$, entonces $\\tau \\in K$. Es cerrada hacia abajo.' },
  { question: 'La dimensión de un simplex $\\sigma$ con $k+1$ vértices es:', options: ['$k+1$', '$k$', '$k-1$', '$2k$'], answer: 1, explanation: 'Un simplex con $k+1$ vértices tiene dimensión $k$. Un vértice es 0-dimensional, una arista es 1-dimensional.' },
  { question: '¿Qué es la subdivisión cromática estándar?', options: ['Una coloración del grafo', 'La operación que modela una ronda del protocolo de immediate snapshot', 'Una partición aleatoria', 'Un algoritmo de ordenamiento'], answer: 1, explanation: 'La subdivisión cromática $\\text{Ch}(\\sigma)$ refina cada simplex preservando colores, modelando las posibles ejecuciones de una ronda IS.' },
  { question: 'El link de un vértice $v$ en un complejo $K$ es:', options: ['El conjunto de vecinos de $v$', 'El conjunto de simplices que contienen a $v$, sin incluir $v$ mismo', 'La estrella de $v$', 'El borde de $K$'], answer: 1, explanation: '$\\text{lk}(v, K) = \\{\\tau : v \\notin \\tau, \\tau \\cup \\{v\\} \\in K\\}$.' },
]

const quizCh04 = [
  { question: 'En immediate snapshot, cada proceso en una ronda:', options: ['Lee y luego escribe', 'Escribe y luego toma un snapshot atómico del arreglo completo', 'Envía mensajes a todos', 'Espera a que todos terminen'], answer: 1, explanation: 'Write-then-snapshot: cada proceso escribe su valor y luego lee atómicamente todo el arreglo.' },
  { question: '¿Qué es una tarea colorless?', options: ['Una tarea sin colores en el grafo', 'Una tarea donde la especificación no depende de la identidad de los procesos', 'Una tarea sin solución', 'Una tarea binaria'], answer: 1, explanation: 'En una tarea colorless, solo importa QUÉ valores se producen, no QUIÉN produce cada uno.' },
  { question: 'El consenso es irresoluble wait-free porque:', options: ['Requiere demasiadas rondas', 'El complejo de protocolo es conexo pero el de salida es desconexo', 'Los procesos son muy lentos', 'La memoria es insuficiente'], answer: 1, explanation: 'No puede existir mapa continuo de un espacio conexo (subdivisión cromática) a uno desconexo (dos puntos de decisión).' },
]

const quizCh05 = [
  { question: '¿Cuántas fallas tolera un protocolo $t$-resiliente?', options: ['Exactamente $t$', 'A lo sumo $t$', 'Al menos $t$', 'Ninguna'], answer: 1, explanation: 'Un protocolo $t$-resiliente funciona correctamente si a lo sumo $t$ procesos fallan.' },
  { question: 'El $k$-set agreement es resoluble $t$-resilientemente cuando:', options: ['$t < k$', '$t = k$', '$t \\leq k$', '$t > k$'], answer: 0, explanation: 'El $k$-set agreement es resoluble iff $t < k$ para fallas por crash.' },
  { question: '¿Qué ventaja tiene el modelo síncrono sobre el asíncrono?', options: ['Más rápido', 'Los procesos ejecutan en rondas, detectando fallas al final de cada ronda', 'Usa menos memoria', 'No necesita consenso'], answer: 1, explanation: 'En el modelo síncrono, la ausencia de mensaje al final de una ronda indica crash del emisor.' },
]

const quizCh06 = [
  { question: '¿Cuántos procesos se necesitan para tolerar $f$ fallas bizantinas?', options: ['$n > f$', '$n > 2f$', '$n \\geq 3f + 1$', '$n > f^2$'], answer: 2, explanation: 'Se necesitan $n \\geq 3f + 1$ procesos. Con menos, un proceso bizantino puede hacer que dos grupos correctos reciban información contradictoria.' },
  { question: 'En una falla bizantina, el proceso:', options: ['Se detiene silenciosamente', 'Puede enviar mensajes inconsistentes a diferentes procesos', 'Solo pierde mensajes', 'Siempre se detecta'], answer: 1, explanation: 'Un proceso bizantino puede comportarse arbitrariamente: mentir, enviar valores diferentes a distintos procesos.' },
  { question: 'El argumento del hexágono demuestra:', options: ['Que el consenso es posible con 3 procesos', 'Que 3 procesos no pueden tolerar 1 falla bizantina para consenso', 'Que PBFT funciona', 'Que el blockchain es seguro'], answer: 1, explanation: 'Con 3 procesos y 1 bizantino, el proceso correcto no puede distinguir cuál de los otros dos miente.' },
]

const quizCh07 = [
  { question: 'La simulación BG permite que:', options: ['$n$ procesos simulen $t+1$ procesos', '$t+1$ procesos simulen $n$ procesos wait-free', 'Un proceso simule todos', 'Solo funciona sin fallas'], answer: 1, explanation: 'BG simulation: $t+1$ procesos $t$-resilientes pueden simular $n$ procesos wait-free.' },
  { question: '¿Qué implica la equivalencia memoria compartida $\\leftrightarrow$ paso de mensajes?', options: ['Son igualmente rápidos', 'Resuelven exactamente las mismas tareas (para computabilidad)', 'Usan la misma cantidad de memoria', 'Son idénticos'], answer: 1, explanation: 'Para solubilidad de tareas, ambos modelos son equivalentes: lo resoluble en uno es resoluble en el otro.' },
  { question: 'Una reducción de modelo A a modelo B significa:', options: ['A es más rápido que B', 'Todo lo resoluble en B es resoluble en A', 'A y B son incompatibles', 'B es obsoleto'], answer: 1, explanation: 'Si A puede simular B, toda tarea resoluble en B también es resoluble en A.' },
]

const quizCh08 = [
  { question: '¿Qué distingue una tarea general de una colorless?', options: ['Usa más procesos', 'La especificación depende de la identidad (color) de cada proceso', 'Requiere más rondas', 'Solo se resuelve con memoria compartida'], answer: 1, explanation: 'En una tarea general, importa QUÉ proceso produce QUÉ valor, no solo el conjunto de valores.' },
  { question: 'La subdivisión cromática estándar preserva:', options: ['Los valores de entrada', 'Los colores (identidades) de los procesos', 'El número de rondas', 'La distancia entre vértices'], answer: 1, explanation: 'La subdivisión cromática asigna a cada nuevo vértice el color del proceso cuya vista representa.' },
  { question: 'El renaming es un ejemplo de tarea:', options: ['Colorless', 'General (coloreada)', 'Imposible', 'Trivial'], answer: 1, explanation: 'En renaming, cada proceso debe elegir un nombre ÚNICO — la especificación depende de quién elige qué.' },
]

const quizCh09 = [
  { question: 'El Lema de Sperner para variedades dice que:', options: ['No existe coloración válida', 'Toda coloración de Sperner de una triangulación tiene un número impar de simplices completamente coloreados', 'Los colores son irrelevantes', 'Solo aplica a dimensión 2'], answer: 1, explanation: 'En toda triangulación de una variedad con coloración de Sperner, el número de simplices arcoíris es impar (por tanto ≥ 1).' },
  { question: '¿Qué es un resultado de separación?', options: ['Un algoritmo de sorting', 'Una demostración de que una tarea requiere estrictamente más rondas que otra', 'Una partición de la red', 'Un tipo de falla'], answer: 1, explanation: 'Un resultado de separación muestra que existen tareas A y B donde A se resuelve en $r$ rondas pero B necesita $r+1$.' },
]

const quizCh10 = [
  { question: 'La imposibilidad del consenso via conectividad se basa en:', options: ['El protocolo es lento', 'El complejo de protocolo es conexo pero el de salida es desconexo', 'No hay suficiente memoria', 'Los mensajes se pierden'], answer: 1, explanation: 'Un mapa continuo de un espacio conexo a uno desconexo no puede respetar las restricciones de carrier.' },
  { question: 'Un "hoyo" en un complejo simplicial indica:', options: ['Un error en el código', 'Un ciclo que no es borde de ningún simplex de mayor dimensión', 'Falta de memoria', 'Una falla de proceso'], answer: 1, explanation: 'Intuitivamente, un hoyo es un ciclo que no se puede rellenar. Formalmente, homología no trivial.' },
  { question: 'Si el complejo de salida tiene un hoyo en dimensión $k$ pero el de protocolo no, entonces:', options: ['La tarea es fácil', 'No puede existir el mapa simplicial requerido', 'Se necesitan más procesos', 'El hoyo desaparece'], answer: 1, explanation: 'Un mapa continuo preserva la topología: no puede crear hoyos donde no los hay ni taparlos.' },
]

const quizCh11 = [
  { question: 'El ACT dice que una tarea es wait-free resoluble iff:', options: ['Existe un algoritmo eficiente', 'Existe $r$ y un mapa simplicial $\\delta: \\text{Ch}^r(\\mathcal{I}) \\to \\mathcal{O}$ portado por $\\Delta$ y que preserva colores', 'Hay suficientes procesos', 'La tarea es colorless'], answer: 1, explanation: 'El Asynchronous Computability Theorem da condición necesaria y suficiente: existencia de mapa simplicial cromático portado.' },
  { question: '¿Por qué el mapa $\\delta$ debe preservar colores?', options: ['Por estética', 'Porque cada proceso debe decidir según su propia identidad', 'Para reducir complejidad', 'No es necesario'], answer: 1, explanation: 'La especificación de la tarea dice qué debe decidir CADA proceso. Preservar colores asegura esto.' },
  { question: 'El ACT generaliza el resultado FLP porque:', options: ['Es más rápido', 'Da condición necesaria Y suficiente para TODA tarea, no solo consenso', 'Usa menos memoria', 'Es más simple'], answer: 1, explanation: 'FLP solo prueba imposibilidad de consenso. El ACT caracteriza completamente qué tareas son resolubles.' },
]

const quizCh12 = [
  { question: 'En el problema de renaming, ¿cuál es la cota inferior para $M$ en wait-free?', options: ['$M \\geq n$', '$M \\geq n + 1$', '$M \\geq 2n + 1$', '$M \\geq n^2$'], answer: 2, explanation: 'Se necesitan al menos $2n + 1$ nombres para que $n + 1$ procesos elijan nombres distintos wait-free.' },
  { question: 'El Index Lemma se usa para:', options: ['Indexar arreglos', 'Demostrar cotas inferiores en renaming via propiedades topológicas', 'Ordenar procesos', 'Calcular complejidad'], answer: 1, explanation: 'El Index Lemma conecta el grado del mapa simplicial con el tamaño mínimo del espacio de nombres.' },
]

const quizCh13 = [
  { question: '¿Qué es shellability en un complejo simplicial?', options: ['Una propiedad de grafos', 'Una propiedad que permite descomponer el complejo en capas de forma ordenada', 'Un algoritmo de búsqueda', 'Un tipo de falla'], answer: 1, explanation: 'Un complejo shellable se puede construir pegando simplices máximos uno a uno, cada uno intersectando los previos en un subcomplejo puro.' },
  { question: '¿Por qué shellability unifica el análisis de modelos?', options: ['Todos los modelos son iguales', 'Los complejos de protocolo de diferentes modelos comparten esta propiedad, permitiendo técnicas comunes', 'Simplifica el código', 'Reduce el número de rondas'], answer: 1, explanation: 'Shellability es una propiedad topológica compartida por complejos de protocolo de muchos modelos, permitiendo análisis uniforme.' },
]

const quizCh14 = [
  { question: 'La equivalencia de modelos de memoria compartida para tareas coloreadas dice:', options: ['Todos usan la misma memoria', 'Atomic snapshot, read-write, e immediate snapshot resuelven las mismas tareas', 'Solo immediate snapshot funciona', 'Depende de la tarea'], answer: 1, explanation: 'Para solubilidad de tareas, los modelos de memoria compartida son equivalentes gracias a simulaciones.' },
  { question: 'Extender BG a tareas coloreadas requiere:', options: ['Más procesos', 'Preservar la estructura cromática durante la simulación', 'Ignorar los colores', 'Cambiar de modelo'], answer: 1, explanation: 'La simulación debe mantener la correspondencia entre identidades de procesos simulados y simuladores.' },
]

const quizCh15 = [
  { question: '¿Qué es una tarea de loop agreement?', options: ['Un protocolo de sincronización', 'Una tarea donde los valores de decisión deben formar un ciclo en un espacio topológico', 'Un algoritmo de deadlock', 'Un tipo de mutex'], answer: 1, explanation: 'Los procesos deben acordar valores que formen un loop (ciclo cerrado) en un espacio dado.' },
  { question: '¿Cuál es la conexión con el Word Problem?', options: ['Se usan palabras como nombres', 'La solubilidad de ciertas tareas loop agreement está relacionada con la decidibilidad del Word Problem para grupos', 'Las palabras son mensajes', 'No hay conexión'], answer: 1, explanation: 'La clasificación de tareas loop agreement conecta con la decidibilidad del Word Problem para grupos finitamente presentados.' },
]

const quizCh16 = [
  { question: '¿Qué es un diagrama de Schlegel?', options: ['Un diagrama UML', 'Una proyección de un politopo de alta dimensión a una dimensión menor preservando estructura combinatoria', 'Un diagrama de flujo', 'Un grafo de Tanner'], answer: 1, explanation: 'Los diagramas de Schlegel permiten visualizar politopos de dimensión $d$ en dimensión $d-1$.' },
  { question: 'La subdivisión de immediate snapshot es un pseudomanifold porque:', options: ['Es una variedad suave', 'Localmente se comporta como una variedad: cada simplex de codimensión 1 es cara de exactamente 2 simplices maximales', 'Tiene un borde suave', 'Es convexo'], answer: 1, explanation: 'La propiedad de pseudomanifold es clave para aplicar herramientas topológicas como el lema de Sperner.' },
]

export const quizRegistry = {
  'quiz-01': { title: 'Quiz — Cap. 1: Introducción', questions: quizCh01 },
  'quiz-02': { title: 'Quiz — Cap. 2: Sistemas de Dos Procesos', questions: quizCh02 },
  'quiz-03': { title: 'Quiz — Cap. 3: Topología Combinatoria', questions: quizCh03 },
  'quiz-04': { title: 'Quiz — Cap. 4: Computación Wait-Free Sin Color', questions: quizCh04 },
  'quiz-05': { title: 'Quiz — Cap. 5: Solubilidad en Distintos Modelos', questions: quizCh05 },
  'quiz-06': { title: 'Quiz — Cap. 6: Resiliencia Bizantina', questions: quizCh06 },
  'quiz-07': { title: 'Quiz — Cap. 7: Simulaciones y Reducciones', questions: quizCh07 },
  'quiz-08': { title: 'Quiz — Cap. 8: Protocolos Read-Write', questions: quizCh08 },
  'quiz-09': { title: 'Quiz — Cap. 9: Protocolos sobre Variedades', questions: quizCh09 },
  'quiz-10': { title: 'Quiz — Cap. 10: Conectividad', questions: quizCh10 },
  'quiz-11': { title: 'Quiz — Cap. 11: Computabilidad Wait-Free General', questions: quizCh11 },
  'quiz-12': { title: 'Quiz — Cap. 12: Renaming', questions: quizCh12 },
  'quiz-13': { title: 'Quiz — Cap. 13: Solubilidad en Modelos Generales', questions: quizCh13 },
  'quiz-14': { title: 'Quiz — Cap. 14: Reducciones para Tareas con Color', questions: quizCh14 },
  'quiz-15': { title: 'Quiz — Cap. 15: Loop Agreement', questions: quizCh15 },
  'quiz-16': { title: 'Quiz — Cap. 16: Subdivisiones de Snapshot', questions: quizCh16 },
}
