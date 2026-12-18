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