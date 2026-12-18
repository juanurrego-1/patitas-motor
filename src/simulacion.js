const Editor = require("./dominio/Editor");
const Recepcion = require("./dominio/Recepcion");

let llegadas = [
  { mascota: "Toby", tipo: "General", motivo: "Control de vacunas", horaLlegada: 480 },
  { mascota: "Max", tipo: "General", motivo: "RevisiÃ³n de piel", horaLlegada: 485 },
  { mascota: "Luna", tipo: "Urgencia", motivo: "IntoxicaciÃ³n", horaLlegada: 490 },
  { mascota: "SimÃ³n", tipo: "General", motivo: "Corte de uÃ±as", horaLlegada: 500 },
  { mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", horaLlegada: 505 },
  { mascota: "Nala", tipo: "General", motivo: "DesparasitaciÃ³n", horaLlegada: 520 },
  { mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", horaLlegada: 540 }
];

let recepcion = new Recepcion();
let editor = new Editor();
let resultados = [];
let indice = 0;
let tiempo = 480;

while (
  indice < llegadas.length ||
  !recepcion.urgencias.estaVacia() ||
  !recepcion.generales.estaVacia()
) {
  while (indice < llegadas.length && llegadas[indice].horaLlegada <= tiempo) {
    recepcion.registrarLlegada(llegadas[indice]);
    indice++;
  }

  if (recepcion.urgencias.estaVacia() && recepcion.generales.estaVacia()) {
    tiempo = llegadas[indice].horaLlegada;
  } else {
    let turno = recepcion.llamarSiguiente();

    resultados.push({
      mascota: turno.mascota,
      tipo: turno.tipo,
      motivo: turno.motivo,
      horaLlegada: turno.horaLlegada,
      horaAtencion: tiempo
    });

    tiempo = tiempo + 20;
  }
}

function formatearHora(minutos) {
  let hora = Math.floor(minutos / 60);
  let minuto = minutos % 60;

  if (minuto < 10) {
    minuto = "0" + minuto;
  }

  return hora + ":" + minuto;
}

for (let resultado of resultados) {
  let espera = resultado.horaAtencion - resultado.horaLlegada;

  console.log(
    resultado.mascota +
      " | llegada: " + formatearHora(resultado.horaLlegada) +
      " | atenciÃ³n: " + formatearHora(resultado.horaAtencion) +
      " | espera: " + espera + " minutos"
  );

  let atencion = {
    motivo: resultado.motivo,
    tipo: resultado.tipo,
    horaLlegada: resultado.horaLlegada,
    horaAtencion: resultado.horaAtencion
  };

  if (resultado.mascota === "Nala") {
    editor.agregar("Rocky", atencion);
    console.log("Error: la atenciÃ³n de Nala quedÃ³ registrada en Rocky");
    editor.deshacer();
    console.log("Error corregido con deshacer");
  }

  editor.agregar(resultado.mascota, atencion);
}

let sumaUrgencias = 0;
let cantidadUrgencias = 0;
let sumaGenerales = 0;
let cantidadGenerales = 0;

for (let resultado of resultados) {
  let espera = resultado.horaAtencion - resultado.horaLlegada;

  if (resultado.tipo === "Urgencia") {
    sumaUrgencias = sumaUrgencias + espera;
    cantidadUrgencias++;
  } else {
    sumaGenerales = sumaGenerales + espera;
    cantidadGenerales++;
  }
}

console.log("Espera promedio de urgencias:", sumaUrgencias / cantidadUrgencias, "minutos");
console.log("Espera promedio de generales:", sumaGenerales / cantidadGenerales, "minutos");

console.log("");
console.log("Historiales actualizados:");

for (let [mascota, historial] of editor.registro.historiales) {
  console.log(mascota);

  historial.recorrer(function (atencion) {
    console.log(
      "  " + atencion.motivo +
      " | " + atencion.tipo +
      " | atenciÃ³n: " + formatearHora(atencion.horaAtencion)
    );
  });
}

console.log("");

let siguiente = recepcion.llamarSiguiente();

if (siguiente === null) {
  console.log("La sala estÃ¡ vacÃ­a, no hay nadie para llamar.");
} else {
  console.log("Siguiente:", siguiente.mascota);
}
