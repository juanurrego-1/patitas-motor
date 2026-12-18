# Bitácora

## Diagrama

cabeza
  |
  v
[ vacunación ] -> [ control de peso ] -> [ limpieza dental ] -> null

Cada caja es un nodo. La flecha es el siguiente.

## Si pierdo un enlace

Si pongo esto:

nodo1.siguiente = null;

Solo se imprime vacunación.

Pasa porque ya no hay flecha para llegar a los otros nodos. El while llega a null y para.


## Lista enlazada

### Agregar al final

1. Lista vacía:
cabeza -> null
cola -> null
Agrego A:
cabeza -> [A] -> null
cola -> [A]
Cambian cabeza y cola. Los dos apuntan a A.

2. Lista con un nodo:
cabeza -> [A] -> null
cola -> [A]
Agrego B al final:
cabeza -> [A] -> [B] -> null
cola -> [B]
Cambia el siguiente de A y cambia cola. Cabeza no cambia.

3. Lista con varios nodos:
cabeza -> [A] -> [B] -> null
cola -> [B]
Agrego C al final:
cabeza -> [A] -> [B] -> [C] -> null
cola -> [C]
Cambia el siguiente de B y cambia cola. Cabeza no cambia.

### Agregar al inicio

4. Lista vacía:
cabeza -> null
cola -> null
Agrego A:
cabeza -> [A] -> null
cola -> [A]
Cambian cabeza y cola. Los dos apuntan a A.

5. Lista con un nodo:
cabeza -> [A] -> null
cola -> [A]
Agrego B al inicio:
cabeza -> [B] -> [A] -> null
cola -> [A]
Cambia el siguiente de B y cambia cabeza. Cola no cambia.

6. Lista con varios nodos:
cabeza -> [A] -> [B] -> null
cola -> [B]
Agrego C al inicio:
cabeza -> [C] -> [A] -> [B] -> null
cola -> [B]
Cambia el siguiente de C y cambia cabeza. Cola no cambia.

## Complejidad

agregarAlFinal: O(1). No recorre, usa cola.
agregarAlInicio: O(1). No recorre, usa cabeza.
recorrer: O(n). Pasa por todos los nodos.
aArreglo: O(n). Pasa por todos los nodos.
estaVacia: O(1). Solo mira tamanio.
obtenerTamanio: O(1). Solo devuelve tamanio.

## Eliminar

### 1. Eliminar la cabeza
cabeza -> [A] -> [B] -> [C] -> null
cola -> [C]
Borro A:
cabeza -> [B] -> [C] -> null
cola -> [C]
Cambia cabeza. Ahora apunta a B.

### 2. Eliminar un nodo del medio
cabeza -> [A] -> [B] -> [C] -> null
cola -> [C]
Borro B:
cabeza -> [A] -> [C] -> null
cola -> [C]
El siguiente de A ahora apunta a C.

### 3. Eliminar la cola
cabeza -> [A] -> [B] -> [C] -> null
cola -> [C]
Borro C:
cabeza -> [A] -> [B] -> null
cola -> [B]
El siguiente de B queda en null y cola ahora es B.

## Complejidad de buscar, insertar y eliminar

buscar: O(n). Puede tocar pasar por todos los nodos.
insertarDespuesDe: O(n). Primero toca buscar el nodo.
eliminar: O(n). Primero toca buscar el nodo.

## Por qué eliminar la cola toca recorrer

La cola solo apunta al último nodo.
Ese nodo no sabe quién está antes de él.
Para borrarlo necesito el nodo anterior, porque su siguiente debe quedar en null y él pasa a ser la nueva cola.
Por eso toca recorrer desde cabeza hasta llegar al anterior.

## Comparación: ListaEnlazada vs. arreglo

| Operación | ListaEnlazada | Arreglo |
| --- | --- | --- |
| Agregar al final | O(n) | O(1) |
| Agregar al inicio | O(1) | O(n) |
| Acceder a la atención número k | O(n) | O(1) |
| Buscar | O(n) | O(n) |
| Eliminar la primera | O(1) | O(n) |

## Medición con 100.000 turnos

- Cola con nodos: 16.996 ms
- Arreglo con push y shift: 546.894 ms

## Complejidades

| Operación | Cola con nodos | Arreglo con push y shift |
| --- | --- | --- |
| Encolar | O(1) | O(1) |
| Desencolar | O(1) | O(n) |
| Ver frente | O(1) | O(1) |
| Esta vacía | O(1) | O(1) |
| Tamaño | O(1) | O(1) |

## Explicación de la diferencia

Encolar es O(1) en ambas: la cola agrega el nodo nuevo usando la referencia `final` y el arreglo agrega al final con `push`.

La diferencia está al desencolar. La cola solo mueve la referencia `frente` al siguiente nodo, por eso es O(1) y no contiene ciclos. En cambio, `shift()` saca el primer elemento del arreglo y mueve todos los demás una posición, por eso es O(n).

Por eso, con 100.000 turnos, la cola con nodos tardó 16.996 ms y el arreglo con `push` y `shift` tardó 546.894 ms.

## Cálculo manual de la simulación

Cada atención dura 20 minutos y hay un solo consultorio.

| Orden | Mascota | Tipo | Hora de llegada | Hora de inicio |
| --- | --- | --- | --- | --- |
| 1 | Toby | General | 8:00 | 8:00 |
| 2 | Luna | Urgencia | 8:10 | 8:20 |
| 3 | Kira | Urgencia | 8:25 | 8:40 |
| 4 | Rocky | Urgencia | 9:00 | 9:00 |
| 5 | Max | General | 8:05 | 9:20 |
| 6 | Simón | General | 8:20 | 9:40 |
| 7 | Nala | General | 8:40 | 10:00 |

Toby se atiende a las 8:00 porque es el único que ha llegado. Cuando el consultorio queda libre a las 8:20, Luna ya llegó y es urgencia, por eso pasa antes que Max y Simón. Lo mismo pasa con Kira a las 8:40 y con Rocky a las 9:00. Cuando ya no hay urgencias esperando, se atienden las generales en orden de llegada: Max, Simón y Nala.

## Comparación con el cálculo manual

El resultado del programa coincide con el cálculo manual: Toby, Luna, Kira, Rocky, Max, Simón y Nala, con las mismas horas de inicio.

- Espera promedio de urgencias: 8.333333333333334 minutos
- Espera promedio de generales: 58.75 minutos

## Traza de deshacer y rehacer

| Paso | Historial | Pila de deshacer | Pila de rehacer |
| --- | --- | --- | --- |
| 1. agregar A | [A] | [agregar A] | [] |
| 2. agregar B | [A, B] | [agregar A, agregar B] | [] |
| 3. eliminar A | [B] | [agregar A, agregar B, eliminar A] | [] |
| 4. deshacer | [A, B] | [agregar A, agregar B] | [eliminar A] |
| 5. deshacer | [A] | [agregar A] | [eliminar A, agregar B] |
| 6. rehacer | [A, B] | [agregar A, agregar B] | [eliminar A] |
| 7. agregar C | [A, B, C] | [agregar A, agregar B, agregar C] | [] |
| 8. rehacer | [A, B, C] | [agregar A, agregar B, agregar C] | [] |

## Verificación

El historial quedó exactamente como debía después de cada paso. El último rehacer no hizo nada porque agregar C vació la pila de rehacer. Deshacer y rehacer con la pila vacía devuelven null y no producen errores.

## Estructuras del motor

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
| --- | --- | --- | --- |
| ListaEnlazada | Secuencial | Historial de atenciones de cada mascota | Agregar al final O(1), agregar al inicio O(1), buscar O(n), eliminar O(n), acceder a la posición k O(n) |
| Cola | FIFO | Sala de espera: el primero en llegar es el primero en ser llamado | Encolar O(1), desencolar O(1), ver el frente O(1) |
| Pila | LIFO | Deshacer y rehacer: se revierte la última acción | Apilar O(1), desapilar O(1), ver el tope O(1) |
| RegistroClinico | Secuencial | Guarda un historial por mascota, indexado con un Map | Buscar el historial de una mascota O(1), registrar una atención O(1) |
| Recepcion | FIFO | Dos colas: urgencias primero, generales después | Registrar llegada O(1), llamar al siguiente O(1) |
| Editor | LIFO | Envuelve al RegistroClinico con las pilas de deshacer y rehacer | Agregar O(1), eliminar O(n), deshacer O(n), rehacer O(n) |

## Diseño recursivo del catálogo

### contarServicios(categoria)
- Caso base: la categoría no tiene subcategorías. Devuelve solo la cantidad de sus propios servicios.
- Reducción: se llama a sí misma con cada subcategoría, que es un catálogo más pequeño.
- Combinación: suma sus propios servicios con los resultados de todas las subcategorías.

### listarCatalogo(categoria, nivel)
- Caso base: la categoría no tiene subcategorías. Imprime su nombre y sus servicios, y no hace más llamadas.
- Reducción: se llama a sí misma con cada subcategoría y con nivel + 1, para aumentar la sangría.
- Combinación: imprime primero la categoría y sus servicios, y después el listado de cada subcategoría en orden.

### profundidad(categoria)
- Caso base: la categoría no tiene subcategorías. Devuelve 1, porque ella sola es un nivel.
- Reducción: se llama a sí misma con cada subcategoría.
- Combinación: devuelve 1 más la mayor profundidad entre sus subcategorías. Si no tiene subcategorías, ese máximo es 0.

## Traza de la pila de llamadas: contarServicios("Cirugías")

1. Se llama contarServicios(Cirugías). Su total empieza en 0, porque no tiene servicios propios.
   Pila: [Cirugías]

2. Recorre su primera subcategoría y se llama contarServicios(Esterilización). Su total empieza en 2.
   Pila: [Cirugías, Esterilización]

3. Esterilización no tiene subcategorías, así que es el caso base: devuelve 2 y sale de la pila.
   El total de Cirugías queda en 0 + 2 = 2.
   Pila: [Cirugías]

4. Recorre su segunda subcategoría y se llama contarServicios(Limpieza dental). Su total empieza en 1.
   Pila: [Cirugías, Limpieza dental]

5. Limpieza dental no tiene subcategorías, así que es el caso base: devuelve 1 y sale de la pila.
   El total de Cirugías queda en 2 + 1 = 3.
   Pila: [Cirugías]

6. Cirugías ya no tiene más subcategorías: devuelve 3 y la pila queda vacía.
   Pila: []

   ## El error del descuento repetido

Si precioPaquete aplicara el 10 % de descuento dentro de la función recursiva, el descuento se aplicaría una vez por cada nivel, no una sola vez al final.

Con la categoría Cirugías pasaría esto:

- Esterilización suma 280000 + 350000 = 630000, y con su descuento devuelve 567000.
- Limpieza dental suma 150000, y con su descuento devuelve 135000.
- Cirugías suma 567000 + 135000 = 702000, y vuelve a aplicar el descuento: devuelve 631800.

El resultado correcto es 702000, porque el total sin descuento es 780000 y el 10 % se resta una sola vez: 780000 * 0.9 = 702000.

El error da 631800, es decir, descuenta 70200 de más. Cada servicio terminó con el descuento aplicado dos veces, una en su subcategoría y otra en Cirugías. Además, un servicio más profundo recibiría el descuento más veces que uno superficial, así que el precio dependería de la profundidad y no solo del total.

Por eso separamos las funciones: sumarPrecios hace la recursión sin tocar el descuento, y precioPaquete aplica el 0.9 una única vez sobre el total ya sumado.

## Por qué imprimirAlReves funciona sin arreglos ni pilas

La clave está en el orden de las dos líneas: primero se llama a imprimir con el nodo siguiente y después se imprime el nodo actual.

Al recorrer la lista, cada llamada queda en pausa esperando a que termine la siguiente, y cada llamada recuerda cuál era su nodo. Esa espera se guarda en la pila de llamadas: la primera atención queda al fondo de la pila y la última queda en el tope.

Cuando se llega al final (nodo null), las llamadas empiezan a terminar en orden inverso: primero termina la última, que imprime la atención más reciente, y de última termina la primera, que imprime la más antigua.

Es decir, no escribimos ninguna pila, pero la pila de llamadas de JavaScript ya es una pila (LIFO): la última llamada en entrar es la primera en salir. Ese orden de salida es exactamente el historial al revés.

## Iterativo contra recursivo

| Operación | Tiempo iterativo | Memoria iterativa | Tiempo recursivo | Memoria recursiva |
| --- | --- | --- | --- | --- |
| Tamaño | O(1), porque la lista guarda el contador | O(1) | O(n), recorre todos los nodos | O(n), una llamada en la pila por nodo |
| Costo total | O(n) | O(1), solo guarda el total | O(n) | O(n), una llamada en la pila por nodo |
| Buscar | O(n) en el peor caso | O(1), solo guarda el nodo actual | O(n) en el peor caso | O(n) en el peor caso, una llamada por nodo visitado |
| Imprimir al revés | O(n) | O(n), necesitaría un arreglo o una pila auxiliar | O(n) | O(n), pero la pila es la de llamadas, no una estructura escrita por nosotros |

### El desbordamiento con 100.000 nodos

Al ejecutar tamanioRecursivo() sobre una lista de 100.000 atenciones, Node lanzó: RangeError: Maximum call stack size exceeded. La versión iterativa devolvió 100000 sin problema.

La causa es la memoria O(n) de la recursión: contar no puede devolver nada hasta que la llamada del nodo siguiente devuelva, así que las 100.000 llamadas quedan vivas al mismo tiempo en la pila, cada una guardando su nodo y su suma pendiente. La pila de llamadas tiene un tamaño máximo fijo, y al superarlo el programa se cae.

En cambio, la versión iterativa usa memoria O(1): reutiliza la misma variable para el nodo actual, así que da igual si la lista tiene 10 o 100.000 nodos.

## Decisión: versión oficial de cada operación

- Tamaño: iterativa. obtenerTamanio() es O(1) en tiempo y memoria porque la lista ya guarda el contador, mientras que la recursiva recorre todo y puede desbordar la pila. No hay ninguna ventaja en la recursiva.
- Costo total: iterativa. Ambas tardan O(n), pero la iterativa usa memoria O(1) y la recursiva O(n), con riesgo de RangeError en historiales muy largos.
- Buscar: iterativa. Mismo tiempo O(n) en el peor caso, pero la iterativa usa memoria O(1). La recursiva no aporta nada aquí.
- Imprimir al revés: recursiva. Es la única donde la recursión sí gana: la versión iterativa necesitaría crear un arreglo o una pila auxiliar y llenarla, mientras que la recursiva logra el orden inverso solo con el orden de las líneas, aprovechando la pila de llamadas. Como los historiales de una mascota son cortos, el riesgo de desbordamiento es bajo. Si algún día un historial creciera a miles de atenciones, habría que cambiarla por la iterativa con pila explícita.

En resumen: la recursión no es más rápida, usa más memoria y tiene un límite duro. Solo se queda donde hace el código más simple, que es imprimir al revés. Las versiones recursivas de tamaño, costo y búsqueda quedan como ejercicio de diseño, no como las oficiales del motor.

## Cierre: resumen de los 12 MiniRetos

| MiniReto | Qué construí | Estructura elegida y por qué |
| --- | --- | --- |
| 1 | El nodo como pieza básica | Nodo con dato y siguiente: permite enlazar datos sin saber cuántos habrá |
| 2 | Historial de atenciones | Lista enlazada: el historial crece sin tamaño fijo y el orden cronológico importa |
| 3 | Operaciones sobre el historial | Lista enlazada: buscar, insertar y eliminar recorriendo nodos |
| 4 | Casos borde | Lista enlazada probada vacía, con un elemento y eliminando la cabeza |
| 5 | Registro de varias mascotas | Map de nombre a lista: encontrar un historial por nombre en O(1) promedio |
| 6 | Recepción por orden de llegada | Cola FIFO: se atiende en el orden en que llegaron |
| 7 | Urgencias con prioridad | Dos colas: urgencias primero, sin romper el orden dentro de cada grupo |
| 8 | Deshacer acciones | Pila LIFO: la última acción es la primera que se revierte |
| 9 | Rehacer y editor completo | Dos pilas: deshacer y rehacer se alimentan entre sí |
| 10 | Catálogo de servicios | Árbol de categorías: la jerarquía de servicios es naturalmente un árbol |
| 11 | Búsqueda y precios en el catálogo | Recursión sobre el árbol: cada subcategoría se resuelve igual que la categoría |
| 12 | Recursión contra iteración | Recursión solo donde simplifica (imprimir al revés); iteración en el resto por memoria O(1) y sin desbordar la pila |

En el reto final integré todo en demo.js, organicé src/ en estructuras/ y dominio/, escribí las pruebas finales y documenté el motor como Patitas v1.0.## Cierre: resumen de los 12 MiniRetos

| MiniReto | Qué construí | Estructura elegida y por qué |
| --- | --- | --- |
| 1 | La clase Nodo y tres atenciones de Lola enlazadas | Nodo con dato y siguiente: permite enlazar datos sin saber cuántos habrá |
| 2 | La lista enlazada con cabeza y cola | Lista enlazada: el historial crece sin tamaño fijo y guardar la cola hace agregar al final O(1) |
| 3 | Buscar, insertar después de un nodo y eliminar | Lista enlazada recorrida nodo a nodo: O(n) en tiempo, O(1) en memoria |
| 4 | Registro clínico con historiales y reporte (v0.1) | Map de mascota a lista: encontrar un historial por nombre en O(1) promedio |
| 5 | Cola FIFO con nodos para turnos | Cola: se atiende en el orden de llegada |
| 6 | Recepción con dos colas de prioridad | Dos colas: urgencias primero, sin romper el orden dentro de cada grupo |
| 7 | Pila LIFO y deshacer/rehacer con dos pilas | Pila: la última acción es la primera que se revierte |
| 8 | Simulación completa (v0.2) | Colas, pilas y listas trabajando juntas en un mismo flujo |
| 9 | Catálogo recursivo: contar, listar y profundidad | Árbol de categorías: la jerarquía de servicios es naturalmente un árbol |
| 10 | Búsquedas recursivas: servicio, ruta, paquete y rango | Recursión sobre el árbol: cada subcategoría se resuelve igual que la categoría |
| 11 | Lista recursiva contra iterativa | Recursión solo donde simplifica (imprimir al revés); iteración en el resto por memoria O(1) y sin desbordar la pila, como pasó con 100.000 nodos |
| 12 | Integración y documentación de Patitas v1.0 | demo.js reúne catálogo, recepción, editor e historiales; src/ organizado en estructuras/ y dominio/ |

Patitas v1.0 queda documentado en el README, con pruebas en pruebas/todo.js y demostración en demo.js.
