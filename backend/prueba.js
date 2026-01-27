const mongoose = require('mongoose');
const Bar = require('./models/bar');
const Pincho = require('./models/pincho');

mongoose.connect('mongodb://127.0.0.1:27017/ruta-pinchos')
  .then(() => {
    console.log('✅ MongoDB conectado para prueba en Compass');
    return crearDatos();
  })
  .catch(err => console.error('❌ Error al conectar MongoDB en Compass:', err));


/*
require('dotenv').config();
const mongoose = require('mongoose');
const Bar = require('./models/bar');
const Pincho = require('./models/pincho');

mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    console.log('✅ MongoDB Atlas conectado para prueba');
    return crearDatos();
  })
  .catch(err => console.error('❌ Error al conectar MongoDB:', err));
*/


async function crearDatos() {
  try {
    const baresData = [
      { nombre: "Las Quejas", direccion: "Calle Albornoz, 6-8", ciudad: "Logroño", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc-QBP_tIfYjpk1JwcxFT-pWzeWFuRjaLoaA&s" },
      { nombre: "Bar Soriano", direccion: "Tr.ª de Laurel, 2", ciudad: "Logroño", imagen: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweqFozzSxJWMj8R8ZZpEOp7AWXRVaKQB-EtjNsctX6__RS0Fs6EX0u0e88gtLbAif4DaLBzboINFofW3sMaWsijVQocMJRAcZyWGOOVr_9HuNZGiSV0i5-o0fasXE3GWQpvEsMcOzQ=s680-w680-h510-rw" },
      { nombre: "Bodeguilla Los Rotos", direccion: "C/ San Agustín 8", ciudad: "Logroño", imagen: "https://www.callelaurel.org/wp-content/uploads/2021/05/1_losrotos.jpg" }
    ];

    const pinchosPorBar = [
      [ // Pinchos para Bar Las Quejas
        { nombre: "Quejas", descripcion: "Montadito de jamón con setas a la pancha y queso de cameros fundido.", precio: 2.5, imagen: "img/quejas.jpg" }/*,
        { nombre: "Pincho de chistorra", descripcion: "Chistorra con pan", precio: 3.0, imagen: "img/chistorra.jpg" },*/
        /*{ nombre: "Pincho de champiñón", descripcion: "Champiñón al ajillo", precio: 2.8, imagen: "img/champi.jpg" }*/
      ],
      [ // Pinchos para Bar El Soriano
        { nombre: "Pincho de Chanpiñon", descripcion: "Pincho de Champiñon", precio: 3.0, imagen: "img/pincho-champinon.jpg" }/*,
        { nombre: "Pincho de queso", descripcion: "Queso curado con membrillo", precio: 2.7, imagen: "img/queso.jpg" },*/
        /*{ nombre: "Pincho de bacalao", descripcion: "Bacalao rebozado", precio: 3.5, imagen: "img/bacalao.jpg" }*/
      ],
      [ // Pinchos para Bar La Tapa
        { nombre: "Rotos", descripcion: "Roto de Gulas", precio: 4.0, imagen: "img/roto-de-gulas.jpg" }/*,
        { nombre: "Pincho de morcilla", descripcion: "Morcilla con piñones", precio: 3.2, imagen: "img/morcilla.jpg" },
        { nombre: "Pincho de pimiento", descripcion: "Pimiento relleno de carne", precio: 3.8, imagen: "img/pimiento.jpg" }*/
      ]
    ];

 /* https://www.callelaurel.org/wp-content/uploads/2023/01/guia-pinchos-2023.pdf */

    for (let i = 0; i < baresData.length; i++) {
      const bar = new Bar(baresData[i]);
      await bar.save();
      console.log('Bar creado:', bar.nombre);

      // Crear los pinchos correspondientes a este bar
      for (const pinchoData of pinchosPorBar[i]) {
        const pincho = new Pincho({ ...pinchoData, bar: bar._id });
        await pincho.save();
        console.log(`Pincho creado en ${bar.nombre}: ${pincho.nombre}`);
      }
    }

    console.log('✅ Datos de prueba creados');
    process.exit();
  } catch (error) {
    console.error('❌ Error creando datos de prueba:', error);
    process.exit(1);
  }
}
