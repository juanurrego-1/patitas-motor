# Registro Clínico Veterinario

## Qué es el proyecto

Es un motor que integra los historiales clínicos de varias mascotas en un registro. Cada mascota tiene su propio historial de atenciones, y con esos datos se genera un reporte con su historial, su número de atenciones, su costo total y su última vacunación.

## Cómo ejecutarlo

```bash
node src/reporte.js
```

## Qué estructuras contiene

- `ListaEnlazada`: guarda el historial de atenciones de cada mascota.
- `RegistroClinico`: guarda un historial por mascota usando un `Map`, donde la clave es el nombre de la mascota.

## Cola de recepción

Después de encolar a Lola, Toby y Mía:

```text
frente                              final
  ↓                                   ↓
[Lola] → [Toby] → [Mía] → null
```

Después de desencolar una vez, sale Lola porque llegó primero:

```text
frente                final
  ↓                     ↓
[Toby] → [Mía] → null

Atendida: Lola
```

## Novedades de la v0.2

- Recepción con dos colas de prioridad: las urgencias se atienden antes que las generales, y dentro de cada cola manda el orden de llegada (FIFO).
- Simulación de la mañana del sábado con siete mascotas, con orden de atención, horas, esperas y espera promedio por tipo.
- Cada atención terminada se registra en el historial de la mascota a través del Editor.
- Sistema de deshacer y rehacer con dos pilas (LIFO): si después de deshacer se hace una acción nueva, ya no se puede rehacer lo anterior.
- Validación de seguridad: llamar al siguiente con la sala vacía muestra un mensaje y no produce errores.

## Cómo ejecutar la simulación

```bash
node src/simulacion.js