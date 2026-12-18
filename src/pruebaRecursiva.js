const ListaEnlazada = require("./estructuras/ListaEnlazada");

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
    { motivo: "DesparasitaciÃ³n", costo: 30000 },
    { motivo: "Limpieza dental", costo: 150000 }
  ]),
  Toby: crearHistorial([
    { motivo: "Control de vacunas", costo: 45000 },
    { motivo: "Herida en pata", costo: 80000 }
  ]),
  "MÃ­a": crearHistorial([
    { motivo: "Triple felina", costo: 85000 },
    { motivo: "EsterilizaciÃ³n", costo: 280000 },
    { motivo: "Control posoperatorio", costo: 60000 },
    { motivo: "DesparasitaciÃ³n", costo: 30000 }
  ])
};

for (const nombre in historiales) {
  let historial = historiales[nombre];

  console.log("---", nombre, "---");
  console.log("TamaÃ±o iterativo:", historial.obtenerTamanio());
  console.log("TamaÃ±o recursivo:", historial.tamanioRecursivo());
  console.log("Costo iterativo:", costoTotalIterativo(historial));
  console.log("Costo recursivo:", historial.costoTotalRecursivo());
  console.log("Buscar iterativo:", historial.buscar(function (dato) {
    return dato.motivo === "DesparasitaciÃ³n";
  }));
  console.log("Buscar recursivo:", historial.buscarRecursivo(function (dato) {
    return dato.motivo === "DesparasitaciÃ³n";
  }));
  console.log("Historial al revÃ©s:");
  historial.imprimirAlReves();
}

console.log("--- Prueba con 100.000 atenciones ---");

let historialGrande = new ListaEnlazada();

for (let i = 0; i < 100000; i++) {
  historialGrande.agregarAlFinal({ motivo: "AtenciÃ³n " + i, costo: 1000 });
}

console.log("TamaÃ±o iterativo:", historialGrande.obtenerTamanio());

try {
  console.log("TamaÃ±o recursivo:", historialGrande.tamanioRecursivo());
} catch (error) {
  console.log("Error recursivo:", error.name + ": " + error.message);
}
