const RegistroClinico = require("./RegistroClinico");
const Pila = require("../estructuras/Pila");

class Editor {
  constructor() {
    this.registro = new RegistroClinico();
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaRehacer = new Pila();

    this.pilaDeshacer.apilar({
      tipo: "agregar",
      mascota: mascota,
      atencion: atencion
    });
  }

  eliminar(mascota, condicion) {
    let historial = this.registro.historiales.get(mascota);

    if (!historial) {
      return null;
    }

    let anterior = null;
    let actual = historial.cabeza;

    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual.dato;
      actual = actual.siguiente;
    }

    let eliminada = historial.eliminar(condicion);

    if (eliminada === null) {
      return null;
    }

    this.pilaRehacer = new Pila();

    this.pilaDeshacer.apilar({
      tipo: "eliminar",
      mascota: mascota,
      atencion: eliminada,
      anterior: anterior
    });

    return eliminada;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return null;
    }

    let accion = this.pilaDeshacer.desapilar();
    let historial = this.registro.historiales.get(accion.mascota);

    if (accion.tipo === "agregar") {
      historial.eliminar(function (atencion) {
        return atencion === accion.atencion;
      });
    } else if (accion.anterior === null) {
      historial.agregarAlInicio(accion.atencion);
    } else {
      historial.insertarDespuesDe(function (atencion) {
        return atencion === accion.anterior;
      }, accion.atencion);
    }

    this.pilaRehacer.apilar(accion);
    return accion;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return null;
    }

    let accion = this.pilaRehacer.desapilar();
    let historial = this.registro.historiales.get(accion.mascota);

    if (accion.tipo === "agregar") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else {
      historial.eliminar(function (atencion) {
        return atencion === accion.atencion;
      });
    }

    this.pilaDeshacer.apilar(accion);
    return accion;
  }
}

module.exports = Editor;
