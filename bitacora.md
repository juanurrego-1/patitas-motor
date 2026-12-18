# BitÃ¡cora

## Diagrama

cabeza
  |
  v
[ vacunaciÃ³n ] -> [ control de peso ] -> [ limpieza dental ] -> null

Cada caja es un nodo. La flecha es el siguiente.

## Si pierdo un enlace

Si pongo esto:

nodo1.siguiente = null;

Solo se imprime vacunaciÃ³n.

Pasa porque ya no hay flecha para llegar a los otros nodos. El while llega a null y para.


## Lista enlazada

### Agregar al final

1. Lista vacÃ­a:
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

4. Lista vacÃ­a:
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

## Por quÃ© eliminar la cola toca recorrer

La cola solo apunta al Ãºltimo nodo.
Ese nodo no sabe quiÃ©n estÃ¡ antes de Ã©l.
Para borrarlo necesito el nodo anterior, porque su siguiente debe quedar en null y Ã©l pasa a ser la nueva cola.
Por eso toca recorrer desde cabeza hasta llegar al anterior.

## ComparaciÃ³n: ListaEnlazada vs. arreglo

| OperaciÃ³n | ListaEnlazada | Arreglo |
| --- | --- | --- |
| Agregar al final | O(n) | O(1) |
| Agregar al inicio | O(1) | O(n) |
| Acceder a la atenciÃ³n nÃºmero k | O(n) | O(1) |
| Buscar | O(n) | O(n) |
| Eliminar la primera | O(1) | O(n) |

## MediciÃ³n con 100.000 turnos

- Cola con nodos: 16.996 ms
- Arreglo con push y shift: 546.894 ms

## Complejidades

| OperaciÃ³n | Cola con nodos | Arreglo con push y shift |
| --- | --- | --- |
| Encolar | O(1) | O(1) |
| Desencolar | O(1) | O(n) |
| Ver frente | O(1) | O(1) |
| Esta vacÃ­a | O(1) | O(1) |
| TamaÃ±o | O(1) | O(1) |

## ExplicaciÃ³n de la diferencia

Encolar es O(1) en ambas: la cola agrega el nodo nuevo usando la referencia `final` y el arreglo agrega al final con `push`.

La diferencia estÃ¡ al desencolar. La cola solo mueve la referencia `frente` al siguiente nodo, por eso es O(1) y no contiene ciclos. En cambio, `shift()` saca el primer elemento del arreglo y mueve todos los demÃ¡s una posiciÃ³n, por eso es O(n).

Por eso, con 100.000 turnos, la cola con nodos tardÃ³ 16.996 ms y el arreglo con `push` y `shift` tardÃ³ 546.894 ms.

## CÃ¡lculo manual de la simulaciÃ³n

Cada atenciÃ³n dura 20 minutos y hay un solo consultorio.

| Orden | Mascota | Tipo | Hora de llegada | Hora de inicio |
| --- | --- | --- | --- | --- |
| 1 | Toby | General | 8:00 | 8:00 |
| 2 | Luna | Urgencia | 8:10 | 8:20 |
| 3 | Kira | Urgencia | 8:25 | 8:40 |
| 4 | Rocky | Urgencia | 9:00 | 9:00 |
| 5 | Max | General | 8:05 | 9:20 |
| 6 | SimÃ³n | General | 8:20 | 9:40 |
| 7 | Nala | General | 8:40 | 10:00 |

Toby se atiende a las 8:00 porque es el Ãºnico que ha llegado. Cuando el consultorio queda libre a las 8:20, Luna ya llegÃ³ y es urgencia, por eso pasa antes que Max y SimÃ³n. Lo mismo pasa con Kira a las 8:40 y con Rocky a las 9:00. Cuando ya no hay urgencias esperando, se atienden las generales en orden de llegada: Max, SimÃ³n y Nala.

## ComparaciÃ³n con el cÃ¡lculo manual

El resultado del programa coincide con el cÃ¡lculo manual: Toby, Luna, Kira, Rocky, Max, SimÃ³n y Nala, con las mismas horas de inicio.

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

## VerificaciÃ³n

El historial quedÃ³ exactamente como debÃ­a despuÃ©s de cada paso. El Ãºltimo rehacer no hizo nada porque agregar C vaciÃ³ la pila de rehacer. Deshacer y rehacer con la pila vacÃ­a devuelven null y no producen errores.

## Estructuras del motor

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
| --- | --- | --- | --- |
| ListaEnlazada | Secuencial | Historial de atenciones de cada mascota | Agregar al final O(1), agregar al inicio O(1), buscar O(n), eliminar O(n), acceder a la posiciÃ³n k O(n) |
| Cola | FIFO | Sala de espera: el primero en llegar es el primero en ser llamado | Encolar O(1), desencolar O(1), ver el frente O(1) |
| Pila | LIFO | Deshacer y rehacer: se revierte la Ãºltima acciÃ³n | Apilar O(1), desapilar O(1), ver el tope O(1) |
| RegistroClinico | Secuencial | Guarda un historial por mascota, indexado con un Map | Buscar el historial de una mascota O(1), registrar una atenciÃ³n O(1) |
| Recepcion | FIFO | Dos colas: urgencias primero, generales despuÃ©s | Registrar llegada O(1), llamar al siguiente O(1) |
| Editor | LIFO | Envuelve al RegistroClinico con las pilas de deshacer y rehacer | Agregar O(1), eliminar O(n), deshacer O(n), rehacer O(n) |

## DiseÃ±o recursivo del catÃ¡logo

### contarServicios(categoria)
- Caso base: la categorÃ­a no tiene subcategorÃ­as. Devuelve solo la cantidad de sus propios servicios.
- ReducciÃ³n: se llama a sÃ­ misma con cada subcategorÃ­a, que es un catÃ¡logo mÃ¡s pequeÃ±o.
- CombinaciÃ³n: suma sus propios servicios con los resultados de todas las subcategorÃ­as.

### listarCatalogo(categoria, nivel)
- Caso base: la categorÃ­a no tiene subcategorÃ­as. Imprime su nombre y sus servicios, y no hace mÃ¡s llamadas.
- ReducciÃ³n: se llama a sÃ­ misma con cada subcategorÃ­a y con nivel + 1, para aumentar la sangrÃ­a.
- CombinaciÃ³n: imprime primero la categorÃ­a y sus servicios, y despuÃ©s el listado de cada subcategorÃ­a en orden.

### profundidad(categoria)
- Caso base: la categorÃ­a no tiene subcategorÃ­as. Devuelve 1, porque ella sola es un nivel.
- ReducciÃ³n: se llama a sÃ­ misma con cada subcategorÃ­a.
- CombinaciÃ³n: devuelve 1 mÃ¡s la mayor profundidad entre sus subcategorÃ­as. Si no tiene subcategorÃ­as, ese mÃ¡ximo es 0.

## Traza de la pila de llamadas: contarServicios("CirugÃ­as")

1. Se llama contarServicios(CirugÃ­as). Su total empieza en 0, porque no tiene servicios propios.
   Pila: [CirugÃ­as]

2. Recorre su primera subcategorÃ­a y se llama contarServicios(EsterilizaciÃ³n). Su total empieza en 2.
   Pila: [CirugÃ­as, EsterilizaciÃ³n]

3. EsterilizaciÃ³n no tiene subcategorÃ­as, asÃ­ que es el caso base: devuelve 2 y sale de la pila.
   El total de CirugÃ­as queda en 0 + 2 = 2.
   Pila: [CirugÃ­as]

4. Recorre su segunda subcategorÃ­a y se llama contarServicios(Limpieza dental). Su total empieza en 1.
   Pila: [CirugÃ­as, Limpieza dental]

5. Limpieza dental no tiene subcategorÃ­as, asÃ­ que es el caso base: devuelve 1 y sale de la pila.
   El total de CirugÃ­as queda en 2 + 1 = 3.
   Pila: [CirugÃ­as]

6. CirugÃ­as ya no tiene mÃ¡s subcategorÃ­as: devuelve 3 y la pila queda vacÃ­a.
   Pila: []

   ## El error del descuento repetido

Si precioPaquete aplicara el 10 % de descuento dentro de la funciÃ³n recursiva, el descuento se aplicarÃ­a una vez por cada nivel, no una sola vez al final.

Con la categorÃ­a CirugÃ­as pasarÃ­a esto:

- EsterilizaciÃ³n suma 280000 + 350000 = 630000, y con su descuento devuelve 567000.
- Limpieza dental suma 150000, y con su descuento devuelve 135000.
- CirugÃ­as suma 567000 + 135000 = 702000, y vuelve a aplicar el descuento: devuelve 631800.

El resultado correcto es 702000, porque el total sin descuento es 780000 y el 10 % se resta una sola vez: 780000 * 0.9 = 702000.

El error da 631800, es decir, descuenta 70200 de mÃ¡s. Cada servicio terminÃ³ con el descuento aplicado dos veces, una en su subcategorÃ­a y otra en CirugÃ­as. AdemÃ¡s, un servicio mÃ¡s profundo recibirÃ­a el descuento mÃ¡s veces que uno superficial, asÃ­ que el precio dependerÃ­a de la profundidad y no solo del total.

Por eso separamos las funciones: sumarPrecios hace la recursiÃ³n sin tocar el descuento, y precioPaquete aplica el 0.9 una Ãºnica vez sobre el total ya sumado.

## Por quÃ© imprimirAlReves funciona sin arreglos ni pilas

La clave estÃ¡ en el orden de las dos lÃ­neas: primero se llama a imprimir con el nodo siguiente y despuÃ©s se imprime el nodo actual.

Al recorrer la lista, cada llamada queda en pausa esperando a que termine la siguiente, y cada llamada recuerda cuÃ¡l era su nodo. Esa espera se guarda en la pila de llamadas: la primera atenciÃ³n queda al fondo de la pila y la Ãºltima queda en el tope.

Cuando se llega al final (nodo null), las llamadas empiezan a terminar en orden inverso: primero termina la Ãºltima, que imprime la atenciÃ³n mÃ¡s reciente, y de Ãºltima termina la primera, que imprime la mÃ¡s antigua.

Es decir, no escribimos ninguna pila, pero la pila de llamadas de JavaScript ya es una pila (LIFO): la Ãºltima llamada en entrar es la primera en salir. Ese orden de salida es exactamente el historial al revÃ©s.

## Iterativo contra recursivo

| OperaciÃ³n | Tiempo iterativo | Memoria iterativa | Tiempo recursivo | Memoria recursiva |
| --- | --- | --- | --- | --- |
| TamaÃ±o | O(1), porque la lista guarda el contador | O(1) | O(n), recorre todos los nodos | O(n), una llamada en la pila por nodo |
| Costo total | O(n) | O(1), solo guarda el total | O(n) | O(n), una llamada en la pila por nodo |
| Buscar | O(n) en el peor caso | O(1), solo guarda el nodo actual | O(n) en el peor caso | O(n) en el peor caso, una llamada por nodo visitado |
| Imprimir al revÃ©s | O(n) | O(n), necesitarÃ­a un arreglo o una pila auxiliar | O(n) | O(n), pero la pila es la de llamadas, no una estructura escrita por nosotros |

### El desbordamiento con 100.000 nodos

Al ejecutar tamanioRecursivo() sobre una lista de 100.000 atenciones, Node lanzÃ³: RangeError: Maximum call stack size exceeded. La versiÃ³n iterativa devolviÃ³ 100000 sin problema.

La causa es la memoria O(n) de la recursiÃ³n: contar no puede devolver nada hasta que la llamada del nodo siguiente devuelva, asÃ­ que las 100.000 llamadas quedan vivas al mismo tiempo en la pila, cada una guardando su nodo y su suma pendiente. La pila de llamadas tiene un tamaÃ±o mÃ¡ximo fijo, y al superarlo el programa se cae.

En cambio, la versiÃ³n iterativa usa memoria O(1): reutiliza la misma variable para el nodo actual, asÃ­ que da igual si la lista tiene 10 o 100.000 nodos.

## DecisiÃ³n: versiÃ³n oficial de cada operaciÃ³n

- TamaÃ±o: iterativa. obtenerTamanio() es O(1) en tiempo y memoria porque la lista ya guarda el contador, mientras que la recursiva recorre todo y puede desbordar la pila. No hay ninguna ventaja en la recursiva.
- Costo total: iterativa. Ambas tardan O(n), pero la iterativa usa memoria O(1) y la recursiva O(n), con riesgo de RangeError en historiales muy largos.
- Buscar: iterativa. Mismo tiempo O(n) en el peor caso, pero la iterativa usa memoria O(1). La recursiva no aporta nada aquÃ­.
- Imprimir al revÃ©s: recursiva. Es la Ãºnica donde la recursiÃ³n sÃ­ gana: la versiÃ³n iterativa necesitarÃ­a crear un arreglo o una pila auxiliar y llenarla, mientras que la recursiva logra el orden inverso solo con el orden de las lÃ­neas, aprovechando la pila de llamadas. Como los historiales de una mascota son cortos, el riesgo de desbordamiento es bajo. Si algÃºn dÃ­a un historial creciera a miles de atenciones, habrÃ­a que cambiarla por la iterativa con pila explÃ­cita.

En resumen: la recursiÃ³n no es mÃ¡s rÃ¡pida, usa mÃ¡s memoria y tiene un lÃ­mite duro. Solo se queda donde hace el cÃ³digo mÃ¡s simple, que es imprimir al revÃ©s. Las versiones recursivas de tamaÃ±o, costo y bÃºsqueda quedan como ejercicio de diseÃ±o, no como las oficiales del motor.

## Cierre: resumen de los 12 MiniRetos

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
