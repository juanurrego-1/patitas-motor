const Nodo = require("./Nodo");

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.cantidad = 0;
  }

  encolar(dato) {
    let nodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.frente = nodo;
      this.final = nodo;
    } else {
      this.final.siguiente = nodo;
      this.final = nodo;
    }

    this.cantidad++;
  }

  desencolar() {
    if (this.estaVacia()) {
      return null;
    }

    let dato = this.frente.dato;
    this.frente = this.frente.siguiente;
    this.cantidad--;

    if (this.frente === null) {
      this.final = null;
    }

    return dato;
  }

  verFrente() {
    if (this.estaVacia()) {
      return null;
    }

    return this.frente.dato;
  }

  estaVacia() {
    return this.frente === null;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Cola;