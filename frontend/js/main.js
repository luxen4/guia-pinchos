
const API_BARES = 'http://localhost:3000/api/bares';
const API_PINCHOS = 'http://localhost:3000/api/pinchos';


document.addEventListener('DOMContentLoaded', () => {
  cargarBares();
});

async function cargarBares() {
  try {
    const response = await fetch(API_BARES);
    const bares = await response.json();

    const contenedor = document.getElementById('bares');
    contenedor.innerHTML = '';

    if (!bares.length) {
      contenedor.innerHTML = `
        <p class="text-gray-500 col-span-full text-center">
          No hay bares todavía 🍺
        </p>`;
      return;
    }

    bares.forEach(bar => {
      const card = document.createElement('div');
      card.className =
        'bg-white rounded-lg shadow p-4 hover:shadow-lg transition cursor-pointer';

      card.innerHTML = `
        <h3 class="text-lg font-semibold text-emerald-700">${bar.nombre}</h3>
        <p class="text-sm text-gray-600">${bar.direccion}</p>
        <p class="text-sm text-gray-500">${bar.ciudad}</p>
        <div class="pinchos mt-4 hidden"></div>
      `;

      card.addEventListener('click', async () => {
        const pinchosDiv = card.querySelector('.pinchos');
        pinchosDiv.classList.toggle('hidden');
        pinchosDiv.innerHTML = 'Cargando pinchos...';

        const res = await fetch(`${API_PINCHOS}?bar=${bar._id}`);
        const pinchos = await res.json();

        pinchosDiv.innerHTML = pinchos.map(p => `
          <div class="border-t pt-2 mt-2">
            <h4 class="font-semibold">${p.nombre} – €${p.precio}</h4>
            <p class="text-sm text-gray-600">${p.descripcion}</p>
          </div>
        `).join('');
      });

      contenedor.appendChild(card);
    });
  } catch (err) {
    console.error(err);
  }
}
