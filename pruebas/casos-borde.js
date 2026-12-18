const ListaEnlazada = require("../src/ListaEnlazada");

function mostrar(nombre, lista, resultado) {
  console.log(nombre);
  console.log("resultado:", resultado);
  console.log("arreglo:", lista.aArreglo());
  console.log("cabeza:", lista.cabeza === null ? null : lista.cabeza.dato);
  console.log("cola:", lista.cola === null ? null : lista.cola.dato);
  console.log("tamanio:", lista.obtenerTamanio());
  console.log("");
}

// 1. Eliminar en una lista vacía
let lista1 = new ListaEnlazada();
let resultado1 = lista1.eliminar(function (dato) {
  return dato === "A";
});
mostrar("1. Eliminar en lista vacía", lista1, resultado1);

// 2. Eliminar el único nodo
let lista2 = new ListaEnlazada();
lista2.agregarAlFinal("A");
let resultado2 = lista2.eliminar(function (dato) {
  return dato === "A";
});
mostrar("2. Eliminar el único nodo", lista2, resultado2);

// 3. Eliminar la cabeza
let lista3 = new ListaEnlazada();
lista3.agregarAlFinal("A");
lista3.agregarAlFinal("B");
lista3.agregarAlFinal("C");
let resultado3 = lista3.eliminar(function (dato) {
  return dato === "A";
});
mostrar("3. Eliminar la cabeza", lista3, resultado3);

// 4. Eliminar la cola
let lista4 = new ListaEnlazada();
lista4.agregarAlFinal("A");
lista4.agregarAlFinal("B");
lista4.agregarAlFinal("C");
let resultado4 = lista4.eliminar(function (dato) {
  return dato === "C";
});
mostrar("4. Eliminar la cola", lista4, resultado4);
console.log("siguiente de la nueva cola:", lista4.cola.siguiente);
console.log("");

// 5. Eliminar algo que no existe
let lista5 = new ListaEnlazada();
lista5.agregarAlFinal("A");
lista5.agregarAlFinal("B");
let resultado5 = lista5.eliminar(function (dato) {
  return dato === "Z";
});
mostrar("5. Eliminar algo que no existe", lista5, resultado5);

// 6. Insertar después de la cola
let lista6 = new ListaEnlazada();
lista6.agregarAlFinal("A");
lista6.agregarAlFinal("B");
let resultado6 = lista6.insertarDespuesDe(
  function (dato) {
    return dato === "B";
  },
  "C"
);
mostrar("6. Insertar después de la cola", lista6, resultado6);