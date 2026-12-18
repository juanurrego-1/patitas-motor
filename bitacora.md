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