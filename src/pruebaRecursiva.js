const ListaEnlazada = require("./ListaEnlazada");

function crearHistorial(atenciones) {
  let historial = new ListaEnlazada();

  for (const atencion of atenciones) {
    historial.agregarAlFinal(atencion);
  }

  return historial;
}

function costoTotalIterativo(historial) {
  let total = 0;

  historial.recorrer(function (dato) {
    total += dato.costo || 0;
  });

  return total;
}

let historiales = {
  Lola: crearHistorial([
    { motivo: "Control de vacunas", costo: 45000 },
    { motivo: "Desparasitación", costo: 30000 },
    { motivo: "Limpieza dental", costo: 150000 }
  ]),
  Toby: crearHistorial([
    { motivo: "Control de vacunas", costo: 45000 },
    { motivo: "Herida en pata", costo: 80000 }
  ]),
  "Mía": crearHistorial([
    { motivo: "Triple felina", costo: 85000 },
    { motivo: "Esterilización", costo: 280000 },
    { motivo: "Control posoperatorio", costo: 60000 },
    { motivo: "Desparasitación", costo: 30000 }
  ])
};

for (const nombre in historiales) {
  let historial = historiales[nombre];

  console.log("---", nombre, "---");
  console.log("Tamaño iterativo:", historial.obtenerTamanio());
  console.log("Tamaño recursivo:", historial.tamanioRecursivo());
  console.log("Costo iterativo:", costoTotalIterativo(historial));
  console.log("Costo recursivo:", historial.costoTotalRecursivo());
  console.log("Buscar iterativo:", historial.buscar(function (dato) {
    return dato.motivo === "Desparasitación";
  }));
  console.log("Buscar recursivo:", historial.buscarRecursivo(function (dato) {
    return dato.motivo === "Desparasitación";
  }));
  console.log("Historial al revés:");
  historial.imprimirAlReves();
}

console.log("--- Prueba con 100.000 atenciones ---");

let historialGrande = new ListaEnlazada();

for (let i = 0; i < 100000; i++) {
  historialGrande.agregarAlFinal({ motivo: "Atención " + i, costo: 1000 });
}

console.log("Tamaño iterativo:", historialGrande.obtenerTamanio());

try {
  console.log("Tamaño recursivo:", historialGrande.tamanioRecursivo());
} catch (error) {
  console.log("Error recursivo:", error.name + ": " + error.message);
}