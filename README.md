# Patitas v1.0

Motor de gestiÃ³n para la clÃ­nica veterinaria Patitas, escrito en JavaScript con Node.js, sin dependencias externas. Maneja el catÃ¡logo de servicios, la recepciÃ³n de mascotas con prioridad para urgencias, los historiales clÃ­nicos y la correcciÃ³n de registros con deshacer y rehacer.

## CÃ³mo ejecutar

DemostraciÃ³n completa, con un solo comando:

    node demo.js

Muestra cinco secciones: el catÃ¡logo con su jerarquÃ­a, la simulaciÃ³n de una maÃ±ana con urgencias, una correcciÃ³n usando deshacer y rehacer, los historiales finales con su costo total, y la bÃºsqueda de un servicio con su ruta y el precio de un paquete.

Pruebas de todas las estructuras:

    node pruebas/todo.js

Cada prueba imprime OK o FALLA. Incluye un caso normal y un caso borde por estructura.

## Estructuras implementadas y su uso en Patitas

- Nodo (src/estructuras/Nodo.js): guarda un dato y la referencia al siguiente. Es la pieza bÃ¡sica de la lista, la cola y la pila.
- ListaEnlazada (src/estructuras/ListaEnlazada.js): guarda el historial de atenciones de cada mascota en orden cronolÃ³gico. Permite agregar, buscar, insertar despuÃ©s de una atenciÃ³n, eliminar, recorrer y versiones recursivas de tamaÃ±o, costo total y bÃºsqueda, ademÃ¡s de imprimir el historial al revÃ©s.
- Cola (src/estructuras/Cola.js): orden de llegada en recepciÃ³n, primero en entrar, primero en salir. Recepcion usa dos colas, una de urgencias y una general, para atender urgencias primero sin perder el orden dentro de cada grupo.
- Pila (src/estructuras/Pila.js): Ãºltimo en entrar, primero en salir. El Editor usa dos pilas, deshacer y rehacer, porque la Ãºltima acciÃ³n registrada es la primera que se revierte.
- Ãrbol de categorÃ­as (src/dominio/catalogo.js): el catÃ¡logo es un Ã¡rbol donde cada categorÃ­a tiene servicios y subcategorÃ­as. Se recorre recursivamente para listar, contar, medir profundidad, buscar un servicio, obtener su ruta, sumar precios, calcular el precio de un paquete y filtrar por rango de precio.
- Map (src/dominio/RegistroClinico.js): asocia cada mascota con su ListaEnlazada de historial, para encontrar el historial por nombre sin recorrer los demÃ¡s.

## OrganizaciÃ³n del cÃ³digo

- src/estructuras/: Nodo, ListaEnlazada, Cola, Pila.
- src/dominio/: RegistroClinico, Recepcion, Editor, catalogo.
- demo.js: demostraciÃ³n final.
- pruebas/todo.js: pruebas finales.
- bitacora.md: registro de decisiones de cada MiniReto.

## Tabla de complejidades

| Estructura | OperaciÃ³n | Tiempo | Memoria extra |
| --- | --- | --- | --- |
| ListaEnlazada | agregarAlInicio | O(1) | O(1) |
| ListaEnlazada | agregarAlFinal | O(1) con referencia al Ãºltimo, O(n) sin ella | O(1) |
| ListaEnlazada | obtenerTamanio | O(1) | O(1) |
| ListaEnlazada | buscar / eliminar / insertarDespuesDe | O(n) | O(1) |
| ListaEnlazada | recorrer / aArreglo | O(n) | O(1) / O(n) |
| ListaEnlazada | tamanioRecursivo / costoTotalRecursivo / buscarRecursivo / imprimirAlReves | O(n) | O(n) por la pila de llamadas |
| Cola | encolar / desencolar / verFrente / estaVacia / tamanio | O(1) | O(1) |
| Pila | apilar / desapilar / verTope / estaVacia / tamanio | O(1) | O(1) |
| Ãrbol (catÃ¡logo) | listar / contar / sumar precios / precio de paquete | O(n) | O(h) por la recursiÃ³n |
| Ãrbol (catÃ¡logo) | buscar servicio / ruta | O(n) en el peor caso | O(h) |
| Map (historiales) | obtener o crear el historial de una mascota | O(1) promedio | O(1) |

n es la cantidad de elementos y h la altura del Ã¡rbol.
