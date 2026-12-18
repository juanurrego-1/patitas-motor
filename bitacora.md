# Bitácora

## Diagrama de nodos

cabeza
  |
  v
[ vacunación | siguiente ] -> [ control de peso | siguiente ] -> [ limpieza dental | null ]

## Perder un enlace

Si asigno `null` al `siguiente` del primer nodo:

​```javascript
nodo1.siguiente = null;
​```

El recorrido solo imprime la primera atención, vacunación, y se detiene.

Esto ocurre porque el `while` avanza usando `siguiente`. Al ser `null`, ya no hay forma de llegar al segundo ni al tercer nodo desde `cabeza`, aunque esos nodos sigan existiendo.