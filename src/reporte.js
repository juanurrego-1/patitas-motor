const RegistroClinico = require("./dominio/RegistroClinico");

let registro = new RegistroClinico();

registro.registrarAtencion("Lola", {
  fecha: "02/02",
  motivo: "VacunaciÃ³n anual",
  veterinario: "Dra. RÃ­os",
  costo: 85000
});
registro.registrarAtencion("Lola", {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. GÃ³mez",
  costo: 40000
});
registro.registrarAtencion("Lola", {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. RÃ­os",
  costo: 150000
});

registro.registrarAtencion("Toby", {
  fecha: "10/01",
  motivo: "Consulta por cojera",
  veterinario: "Dr. GÃ³mez",
  costo: 60000
});
registro.registrarAtencion("Toby", {
  fecha: "12/01",
  motivo: "RadiografÃ­a de pata",
  veterinario: "Dr. GÃ³mez",
  costo: 120000
});
registro.registrarAtencion("Toby", {
  fecha: "05/04",
  motivo: "VacunaciÃ³n anual",
  veterinario: "Dra. RÃ­os",
  costo: 85000
});

registro.registrarAtencion("MÃ­a", {
  fecha: "18/02",
  motivo: "EsterilizaciÃ³n",
  veterinario: "Dra. RÃ­os",
  costo: 280000
});
registro.registrarAtencion("MÃ­a", {
  fecha: "25/02",
  motivo: "Control posquirÃºrgico",
  veterinario: "Dra. RÃ­os",
  costo: 0
});

for (let [mascota, historial] of registro.historiales) {
  console.log(mascota);

  let total = 0;

  historial.recorrer(function (atencion) {
    console.log(atencion);
    total = total + atencion.costo;
  });

  console.log("NÃºmero de atenciones:", historial.obtenerTamanio());
  console.log("Costo total:", total);

    let vacunacion = historial.buscar(function (atencion) {
    return atencion.motivo === "VacunaciÃ³n anual";
  });

  if (vacunacion) {
    console.log("Ãšltima vacunaciÃ³n:", vacunacion.fecha);
  } else {
    console.log("Ãšltima vacunaciÃ³n: sin registro");
  }
  console.log("");
}
