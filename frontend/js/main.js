document.addEventListener('DOMContentLoaded', () => {
  cargarBares();
});

// Detectamos si estamos en producción o en desarrollo
const IS_PROD = window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';

const API_BARES = IS_PROD 
  ? 'https://guia-pinchos.onrender.com/api/bares'
  : 'http://localhost:3000/api/bares';

const API_PINCHOS = IS_PROD 
  ? 'https://guia-pinchos.onrender.com/api/pinchos'
  : 'http://localhost:3000/api/pinchos';

async function cargarBares() {
  try {
    const response = await fetch(API_BARES);
    const bares = await response.json();

    const contenedor = document.getElementById('bares');
    contenedor.innerHTML = '';

    if (bares.length === 0) {
      contenedor.innerHTML = `<p class="text-gray-500 col-span-full text-center">No hay bares todavía 🍺</p>`;
      return;
    }

    bares.forEach(bar => {
      const card = document.createElement('div');
      card.className = 'bg-white rounded-lg shadow p-4 hover:shadow-lg transition cursor-pointer';
      card.innerHTML = `
        <h3 class="text-lg font-semibold text-emerald-700">${bar.nombre}</h3>
        <p class="text-sm text-gray-600">${bar.direccion}</p>
        <p class="text-sm text-gray-500">${bar.ciudad}</p>
        <div class="pinchos mt-4"></div> <!-- Aquí pintaremos los pinchos -->
      `;

      // Evento click para cargar los pinchos
      card.addEventListener('click', async () => {
        const pinchosDiv = card.querySelector('.pinchos');
        pinchosDiv.innerHTML = 'Cargando pinchos...';

        try {
          const res = await fetch(`${API_PINCHOS}?bar=${bar._id}`);
          const pinchos = await res.json();

          if (pinchos.length === 0) {
            pinchosDiv.innerHTML = '<p class="text-gray-500">No hay pinchos 😢</p>';
            return;
          }

          pinchosDiv.innerHTML = pinchos.map(p => `
            <div class="border-t border-gray-200 mt-2 pt-2">
              <h4 class="font-semibold">${p.nombre} - €${p.precio}</h4>
              <p class="text-sm text-gray-600">${p.descripcion}</p>
            </div>
          `).join('');

        } catch (err) {
          pinchosDiv.innerHTML = '<p class="text-red-500">Error cargando pinchos 😢</p>';
          console.error(err);
        }
      });

      contenedor.appendChild(card);
    });

  } catch (error) {
    console.error('❌ Error cargando bares:', error);
    document.getElementById('bares').innerHTML = `<p class="text-red-500 col-span-full text-center">Error cargando bares 😢</p>`;
  }
}
