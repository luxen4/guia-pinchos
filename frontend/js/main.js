/*const API_BARES = 'http://localhost:3000/api/bares';
const API_PINCHOS = 'http://localhost:3000/api/pinchos';*/

const API_BARES = 'https://guia-pinchos.onrender.com/api/bares';
const API_PINCHOS = 'https:/guia-pinchos.onrender.com/api/pinchos';



document.addEventListener('DOMContentLoaded', () => {
  cargarBares();
});

async function cargarBares() {
  try {
    const response = await fetch(API_BARES);
    if (!response.ok) throw new Error('Error en la petición de bares');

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
      
      // Card del bar con botón desplegable
      card.innerHTML = `
        <h3 class="text-lg font-semibold text-emerald-700">${bar.nombre}</h3>
        <p class="text-sm text-gray-600">${bar.direccion}</p>
        <p class="text-sm text-gray-500">${bar.ciudad}</p>
        <button class="mt-2 text-sm text-emerald-600 hover:underline" data-barid="${bar._id}">
          Mostrar pinchos ▼
        </button>
        <div class="pinchos mt-4 hidden"></div>
      `;

      const boton = card.querySelector('button');
      const pinchosDiv = card.querySelector('.pinchos');

      boton.addEventListener('click', async () => {
        // Toggle del desplegable
        if (!pinchosDiv.classList.contains('hidden')) {
          pinchosDiv.classList.add('hidden');
          boton.textContent = 'Mostrar pinchos ▼';
          return;
        }

        pinchosDiv.classList.remove('hidden');
        boton.textContent = 'Ocultar pinchos ▲';
        pinchosDiv.innerHTML = 'Cargando pinchos...';

        try {
          const res = await fetch(`${API_PINCHOS}?bar=${bar._id}`);
          if (!res.ok) throw new Error('Error al cargar pinchos');

          const pinchos = await res.json();

          if (pinchos.length === 0) {
            pinchosDiv.innerHTML = '<p class="text-gray-500">No hay pinchos 😢</p>';
            return;
          }

          // Pintar pinchos como enlaces a ficha propia
          pinchosDiv.innerHTML = pinchos.map(p => `
            <div class="border-t border-gray-200 mt-2 pt-2">
              <a href="pincho.html?id=${p._id}" class="font-semibold text-emerald-700 hover:underline">
                ${p.nombre} - €${p.precio}
              </a>
              <p class="text-sm text-gray-600">${p.descripcion}</p>
            </div>
          `).join('');

        } catch (err) {
          pinchosDiv.innerHTML = '<p class="text-red-500">Error cargando pinchos 😢</p>';
          console.error('Error cargando pinchos:', err);
        }
      });

      contenedor.appendChild(card);
    });

  } catch (error) {
    console.error('❌ Error cargando bares:', error);

  alert(
    '❌ Error cargando bares 😢\n\n' +
    'No se pudo conectar con el servidor.\n' +
    '¿Está encendido el backend?\n' +
    '¿Estás en la misma WiFi que el PC?\n\n' +
    'Detalle técnico:\n' + error.message
  );

    document.getElementById('bares').innerHTML = `<p class="text-red-500 col-span-full text-center">Error cargando bares 😢</p>`;
  }
}
