const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");
const { catalogo, listarCatalogo, buscarServicio, rutaDeServicio, precioPaquete } = require("./src/dominio/catalogo");

console.log("=== PATITAS v1.0 ===");

console.log("\n--- 1. Catálogo de servicios ---");
listarCatalogo(catalogo, 0);

console.log("\n--- 2. Simulación de la mañana ---");
let recepcion = new Recepcion();
let editor = new Editor();

let llegadas = [
  { mascota: "Lola", tipo: "General", motivo: "Control de vacunas", costo: 45000 },
  { mascota: "Toby", tipo: "Urgencia", motivo: "Herida en pata", costo: 80000 },
  { mascota: "Mía", tipo: "General", motivo: "Triple felina", costo: 85000 },
  { mascota: "Rocky", tipo: "Urgencia", motivo: "Intoxicación", costo: 120000 },
  { mascota: "Lola", tipo: "General", motivo: "Desparasitación", costo: 30000 }
];

for (const turno of llegadas) {
  recepcion.registrarLlegada(turno);
  console.log("Llega:", turno.mascota, "-", turno.tipo, "-", turno.motivo);
}

console.log("\nOrden de atención (urgencias primero):");
let turno = recepcion.llamarSiguiente();
while (turno !== null) {
  console.log("Se atiende a:", turno.mascota, "-", turno.motivo);
  editor.agregar(turno.mascota, { motivo: turno.motivo, costo: turno.costo });
  turno = recepcion.llamarSiguiente();
}

console.log("\n--- 3. Corrección con deshacer y rehacer ---");
editor.agregar("Toby", { motivo: "Radiografía", costo: 999999 });
console.log("Se registró por error una radiografía de 999999 para Toby.");
console.log("Historial de Toby:", editor.registro.historiales.get("Toby").aArreglo());

editor.deshacer();
console.log("Deshacer: la radiografía desaparece.");
console.log("Historial de Toby:", editor.registro.historiales.get("Toby").aArreglo());

editor.rehacer();
console.log("Rehacer: la radiografía vuelve.");
console.log("Historial de Toby:", editor.registro.historiales.get("Toby").aArreglo());

editor.deshacer();
editor.agregar("Toby", { motivo: "Radiografía", costo: 90000 });
console.log("Corrección final: radiografía con el costo correcto, 90000.");

console.log("\n--- 4. Historiales finales ---");
for (const [mascota, historial] of editor.registro.historiales) {
  console.log(mascota + ":", historial.aArreglo());
  console.log("  Atenciones:", historial.obtenerTamanio(), "| Costo total:", historial.costoTotalRecursivo());
}

console.log("\n--- 5. Búsqueda de un servicio ---");
console.log("Servicio:", buscarServicio(catalogo, "Consulta oftalmológica"));
console.log("Ruta:", rutaDeServicio(catalogo, "Consulta oftalmológica"));
let vacunas = catalogo.subcategorias.find(function (c) { return c.nombre === "Vacunas"; });
console.log("Precio del paquete Vacunas:", precioPaquete(vacunas));
console.log("Servicio que no existe:", buscarServicio(catalogo, "Peluquería"));