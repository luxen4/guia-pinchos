const API = "http://localhost:3000/api/bares";

// Si estamos en index.html
if (document.getElementById("bares")) {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const contenedor = document.getElementById("bares");

      data.forEach(bar => {
        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
          <img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1">
          <div class="card-body">
            <h2>${bar.nombre}</h2>
            <p>${bar.direccion} - ${bar.ciudad}</p>
            <a class="btn" href="bar.html?id=${bar.id}">Ver pinchos</a>
          </div>
        `;

        contenedor.appendChild(div);
      });
    });
}

// Si estamos en bar.html
if (document.getElementById("pinchos")) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  fetch(`${API}/${id}`)
    .then(res => res.json())
    .then(bar => {

      document.getElementById("nombreBar").textContent = bar.nombre;
      document.getElementById("direccionBar").textContent = `${bar.direccion} - ${bar.ciudad}`;

      const contenedor = document.getElementById("pinchos");

      bar.pinchos.forEach(p => {
        const div = document.createElement("div");
        div.className = "pincho";

        div.innerHTML = `
          <h3>${p.nombre}</h3>
          <p>${p.descripcion}</p>
          <strong>${p.precio} €</strong>
        `;

        contenedor.appendChild(div);
      });
    });
}