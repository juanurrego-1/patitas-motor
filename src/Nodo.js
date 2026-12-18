class Nodo {
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null;
  }
}

module.exports = Nodo;

nodo1.siguiente = null;

actual = cabeza;

while (actual !== null) {
  console.log(actual.dato);
  actual = actual.siguiente;
}