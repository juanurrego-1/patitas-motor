const ListaEnlazada = require("../src/ListaEnlazada");

function mostrar(nombre, lista) {
  console.log(nombre);
  console.log("arreglo:", lista.aArreglo());
  console.log("cabeza:", lista.cabeza.dato);
  console.log("cola:", lista.cola.dato);
  console.log("tamanio:", lista.obtenerTamanio());
  console.log("estaVacia:", lista.estaVacia());
  console.log("");
}

// 1. Agregar al final en lista vacía
let lista1 = new ListaEnlazada();
lista1.agregarAlFinal("A");
mostrar("1. Final, vacía", lista1);

// 2. Agregar al final en lista con un nodo
lista1.agregarAlFinal("B");
mostrar("2. Final, un nodo", lista1);

// 3. Agregar al final en lista con varios nodos
lista1.agregarAlFinal("C");
mostrar("3. Final, varios nodos", lista1);

// 4. Agregar al inicio en lista vacía
let lista2 = new ListaEnlazada();
lista2.agregarAlInicio("A");
mostrar("4. Inicio, vacía", lista2);

// 5. Agregar al inicio en lista con un nodo
lista2.agregarAlInicio("B");
mostrar("5. Inicio, un nodo", lista2);

// 6. Agregar al inicio en lista con varios nodos
lista2.agregarAlInicio("C");
mostrar("6. Inicio, varios nodos", lista2);