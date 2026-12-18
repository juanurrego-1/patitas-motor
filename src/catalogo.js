const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 }
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 }
          ],
          subcategorias: [
            {
              nombre: "Oftalmología",
              servicios: [
                { nombre: "Consulta oftalmológica", precio: 120000 }
              ],
              subcategorias: []
            }
          ]
        }
      ]
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 }
          ],
          subcategorias: []
        },
        {
          nombre: "Limpieza dental",
          servicios: [
            { nombre: "Con anestesia", precio: 150000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 }
      ],
      subcategorias: []
    }
  ]
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;

  for (const subcategoria of categoria.subcategorias) {
    total += contarServicios(subcategoria);
  }

  return total;
}

console.log("Total de servicios:", contarServicios(catalogo));

function listarCatalogo(categoria, nivel) {
  console.log("  ".repeat(nivel) + categoria.nombre);

  for (const servicio of categoria.servicios) {
    console.log("  ".repeat(nivel + 1) + "- " + servicio.nombre + ": $" + servicio.precio);
  }

  for (const subcategoria of categoria.subcategorias) {
    listarCatalogo(subcategoria, nivel + 1);
  }
}

listarCatalogo(catalogo, 0);

function profundidad(categoria) {
  let mayor = 0;

  for (const subcategoria of categoria.subcategorias) {
    let profundidadSub = profundidad(subcategoria);

    if (profundidadSub > mayor) {
      mayor = profundidadSub;
    }
  }

  return 1 + mayor;
}

console.log("Profundidad:", profundidad(catalogo));

function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    let encontrado = buscarServicio(subcategoria, nombre);

    if (encontrado !== null) {
      return encontrado;
    }
  }

  return null;
}

console.log(buscarServicio(catalogo, "Gata"));
console.log(buscarServicio(catalogo, "Peluquería"));

function rutaDeServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return [categoria.nombre, nombre];
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    let ruta = rutaDeServicio(subcategoria, nombre);

    if (ruta !== null) {
      return [categoria.nombre, ...ruta];
    }
  }

  return null;
}

console.log(rutaDeServicio(catalogo, "Gata"));
console.log(rutaDeServicio(catalogo, "Peluquería"));

function sumarPrecios(categoria) {
  let total = 0;

  for (const servicio of categoria.servicios) {
    total += servicio.precio;
  }

  for (const subcategoria of categoria.subcategorias) {
    total += sumarPrecios(subcategoria);
  }

  return total;
}

function precioPaquete(categoria) {
  return sumarPrecios(categoria) * 0.9;
}

let cirugias = catalogo.subcategorias[1];
console.log("Paquete Cirugías:", precioPaquete(cirugias));

function serviciosEnRango(categoria, min, max) {
  let resultado = [];

  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      resultado.push(servicio);
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    resultado = resultado.concat(serviciosEnRango(subcategoria, min, max));
  }

  return resultado;
}

console.log(serviciosEnRango(catalogo, 80000, 150000));

console.log("--- Pruebas ---");

// Primer nivel de categorías: Rabia está en Vacunas
console.log(buscarServicio(catalogo, "Rabia"));
console.log(rutaDeServicio(catalogo, "Rabia"));

// Nivel más profundo: Consulta oftalmológica
console.log(buscarServicio(catalogo, "Consulta oftalmológica"));
console.log(rutaDeServicio(catalogo, "Consulta oftalmológica"));

// No existe
console.log(buscarServicio(catalogo, "Peluquería"));
console.log(rutaDeServicio(catalogo, "Peluquería"));

// Paquete de una categoría y de una categoría vacía
let vacunas = catalogo.subcategorias[2];
console.log("Paquete Vacunas:", precioPaquete(vacunas));
console.log("Paquete vacío:", precioPaquete({ nombre: "Vacía", servicios: [], subcategorias: [] }));

// Rango sin resultados
console.log(serviciosEnRango(catalogo, 1000000, 2000000));

module.exports = catalogo;