const Cola = require("../src/Cola");

let cola = new Cola();

cola.encolar({
  mascota: "Lola",
  tutor: "Ana",
  horaLlegada: "08:00",
  motivo: "Vacunación anual"
});
cola.encolar({
  mascota: "Toby",
  tutor: "Carlos",
  horaLlegada: "08:05",
  motivo: "Consulta por cojera"
});
cola.encolar({
  mascota: "Mía",
  tutor: "Laura",
  horaLlegada: "08:10",
  motivo: "Control posquirúrgico"
});
cola.encolar({
  mascota: "Rocky",
  tutor: "Pedro",
  horaLlegada: "08:15",
  motivo: "Control de peso"
});
cola.encolar({
  mascota: "Nina",
  tutor: "Sofía",
  horaLlegada: "08:20",
  motivo: "Limpieza dental"
});

console.log("Sigue:", cola.verFrente());
console.log("Esperan:", cola.tamanio());

while (!cola.estaVacia()) {
  console.log("Atendido:", cola.desencolar());
}

console.log("Desencolar vacía:", cola.desencolar());

let colaGrande = new Cola();

console.time("Cola con nodos");
for (let i = 0; i < 100000; i++) {
  colaGrande.encolar({ mascota: "Mascota " + i });
}
while (!colaGrande.estaVacia()) {
  colaGrande.desencolar();
}
console.timeEnd("Cola con nodos");

let arreglo = [];

console.time("Arreglo con push y shift");
for (let i = 0; i < 100000; i++) {
  arreglo.push({ mascota: "Mascota " + i });
}
while (arreglo.length > 0) {
  arreglo.shift();
}
console.timeEnd("Arreglo con push y shift");