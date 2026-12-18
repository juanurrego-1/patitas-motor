const Nodo = require("./Nodo");

// Decisión: se construye con nodos reutilizando la clase Nodo,
// igual que la Cola. Apilar y desapilar solo mueven la referencia
// al tope, por eso todas las operaciones son O(1).
class Pila {
  constructor() {
    this.tope = null;
    this.cantidad = 0;
  }

  apilar(dato) {
    let nodo = new Nodo(dato);
    nodo.siguiente = this.tope;
    this.tope = nodo;
    this.cantidad++;
  }

  desapilar() {
    if (this.estaVacia()) {
      return null;
    }

    let dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.cantidad--;
    return dato;
  }

  verTope() {
    if (this.estaVacia()) {
      return null;
    }

    return this.tope.dato;
  }

  estaVacia() {
    return this.tope === null;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Pila;