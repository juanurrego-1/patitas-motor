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

module.exports = catalogo;