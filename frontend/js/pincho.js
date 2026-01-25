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
      <h2 class="text-2xl font-bold text-emerald-700 mb-2">${p.nombre}</h2>
      <p class="text-gray-600 mb-2">${p.descripcion}</p>
      <p class="font-semibold mb-2">Precio: €${p.precio}</p>
      ${p.imagen ? `<img src="${p.imagen}" alt="${p.nombre}" class="rounded shadow">` : ''}
      <p class="mt-4 text-sm text-gray-500">Bar: ${p.bar.nombre}</p>
      <p class="text-sm text-gray-500">${p.bar.direccion}, ${p.bar.ciudad}</p>
    `;
  } catch (err) {
    console.error(err);
    contenedor.innerHTML = '<p class="text-red-500">❌ Error cargando el pincho</p>';
  }
}
