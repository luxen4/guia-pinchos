const API_PINCHOS = 'http://localhost:3000/api/pinchos';

// Leer el id del query string
const params = new URLSearchParams(window.location.search);
const pinchoId = params.get('id');

const contenedor = document.getElementById('pincho');

if (!pinchoId) {
  contenedor.innerHTML = '<p class="text-red-500">❌ No se encontró el pincho</p>';
} else {
  cargarPincho(pinchoId);
}

async function cargarPincho(id) {
  try {
    const res = await fetch(`${API_PINCHOS}/${id}`);
    if (!res.ok) throw new Error('Error al obtener pincho');

    const p = await res.json();

    contenedor.innerHTML = `
      <div class="flex flex-col md:flex-row items-start mb-4 p-4 border rounded shadow">
        <!-- Imagen a la izquierda -->
        ${p.imagen ? `
        <img src="${p.imagen}" alt="${p.nombre}" class="w-full md:w-48 rounded shadow mb-2 md:mb-0 md:mr-4">
        ` : ''}

        <!-- Descripción a la derecha -->
        <div class="flex-1">
          <h2 class="text-2xl font-bold text-emerald-700 mb-2">${p.nombre}</h2>
          <p class="font-semibold mb-2">Precio: €${p.precio}</p>
          <p class="text-gray-600">${p.descripcion}</p>
        </div>
      </div>

      <!-- Información del bar -->
      <p class="mt-4 text-sm text-gray-500">Bar: ${p.bar.nombre}</p>
      <p class="text-sm text-gray-500">${p.bar.direccion}, ${p.bar.ciudad}</p>
    `;
  } catch (err) {
    console.error(err);
    contenedor.innerHTML = '<p class="text-red-500">❌ Error cargando el pincho</p>';
  }
}