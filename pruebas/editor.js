const Editor = require("../src/Editor");

let editor = new Editor();

function textoPila(pila) {
  let acciones = [];
  let actual = pila.tope;

  while (actual !== null) {
    acciones.push(actual.dato.tipo + " " + actual.dato.atencion.motivo);
    actual = actual.siguiente;
  }

  return "[" + acciones.reverse().join(", ") + "]";
}

function mostrar(paso) {
  let historial = editor.registro.historiales.get("Toby");
  let motivos = historial.aArreglo().map(function (atencion) {
    return atencion.motivo;
  });

  console.log(paso);
  console.log("historial:", "[" + motivos.join(", ") + "]");
  console.log("pilaDeshacer:", textoPila(editor.pilaDeshacer));
  console.log("pilaRehacer:", textoPila(editor.pilaRehacer));
  console.log("");
}

editor.agregar("Toby", { motivo: "A" });
mostrar("1. agregar A");

editor.agregar("Toby", { motivo: "B" });
mostrar("2. agregar B");

editor.eliminar("Toby", function (atencion) {
  return atencion.motivo === "A";
});
mostrar("3. eliminar A");

editor.deshacer();
mostrar("4. deshacer");

editor.deshacer();
mostrar("5. deshacer");

editor.rehacer();
mostrar("6. rehacer");

editor.agregar("Toby", { motivo: "C" });
mostrar("7. agregar C");

editor.rehacer();
mostrar("8. rehacer");

