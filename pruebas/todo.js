const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");

function verificar(nombre, condicion) {
  console.log((condicion ? "OK   " : "FALLA") + " - " + nombre);
}

// Nodo
let nodo = new Nodo("Lola");
verificar("Nodo guarda su dato", nodo.dato === "Lola");
verificar("Nodo nuevo no apunta a nadie (borde)", nodo.siguiente === null);

// ListaEnlazada
let lista = new ListaEnlazada();
lista.agregarAlFinal({ motivo: "Vacunas", costo: 45000 });
lista.agregarAlFinal({ motivo: "Desparasitación", costo: 30000 });
verificar("Lista guarda en orden y cuenta", lista.obtenerTamanio() === 2 && lista.aArreglo()[0].motivo === "Vacunas");
verificar("Lista busca un dato existente", lista.buscar(function (d) { return d.motivo === "Desparasitación"; }).costo === 30000);
let listaVacia = new ListaEnlazada();
verificar("Lista vacía: tamaño 0 y búsqueda null (borde)", listaVacia.obtenerTamanio() === 0 && listaVacia.buscar(function () { return true; }) === null);
verificar("Lista elimina y devuelve el dato", lista.eliminar(function (d) { return d.motivo === "Vacunas"; }).costo === 45000 && lista.obtenerTamanio() === 1);
verificar("Recursivo coincide con iterativo", lista.tamanioRecursivo() === lista.obtenerTamanio() && lista.costoTotalRecursivo() === 30000);

// Cola
let cola = new Cola();
cola.encolar("Lola");
cola.encolar("Toby");
verificar("Cola atiende en orden de llegada (FIFO)", cola.desencolar() === "Lola" && cola.verFrente() === "Toby");
let colaVacia = new Cola();
verificar("Cola vacía: desencolar da null (borde)", colaVacia.estaVacia() && colaVacia.desencolar() === null);

// Pila
let pila = new Pila();
pila.apilar("primera");
pila.apilar("segunda");
verificar("Pila devuelve lo último que entró (LIFO)", pila.desapilar() === "segunda" && pila.verTope() === "primera");
let pilaVacia = new Pila();
verificar("Pila vacía: desapilar da null (borde)", pilaVacia.estaVacia() && pilaVacia.desapilar() === null);