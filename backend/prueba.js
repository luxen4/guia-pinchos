/*const mongoose = require('mongoose');
const Bar = require('./models/bar');
const Pincho = require('./models/pincho');

mongoose.connect('mongodb://127.0.0.1:27017/ruta-pinchos')
  .then(() => {
    console.log('✅ MongoDB conectado para prueba');
    return crearDatos();
  })
  .catch(err => console.error('❌ Error al conectar MongoDB:', err));
*/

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



async function crearDatos() {
  try {
    const baresData = [
      { nombre: "Bar La Cuchara", direccion: "Calle Mayor 10", ciudad: "Logroño" },
      { nombre: "Bar El Pincho", direccion: "Calle Nueva 5", ciudad: "Bilbao" },
      { nombre: "Bar La Tapa", direccion: "Plaza Central 2", ciudad: "Pamplona" }
    ];

    const pinchosPorBar = [
      [ // Pinchos para Bar La Cuchara
        { nombre: "Pincho de tortilla", descripcion: "Tortilla con cebolla", precio: 2.5, imagen: "tortilla.jpg" },
        { nombre: "Pincho de chistorra", descripcion: "Chistorra con pan", precio: 3.0, imagen: "chistorra.jpg" },
        { nombre: "Pincho de champiñón", descripcion: "Champiñón al ajillo", precio: 2.8, imagen: "champi.jpg" }
      ],
      [ // Pinchos para Bar El Pincho
        { nombre: "Pincho de jamón", descripcion: "Jamón con pan", precio: 3.0, imagen: "jamon.jpg" },
        { nombre: "Pincho de queso", descripcion: "Queso curado con membrillo", precio: 2.7, imagen: "queso.jpg" },
        { nombre: "Pincho de bacalao", descripcion: "Bacalao rebozado", precio: 3.5, imagen: "bacalao.jpg" }
      ],
      [ // Pinchos para Bar La Tapa
        { nombre: "Pincho de gambas", descripcion: "Gambas al ajillo", precio: 4.0, imagen: "gambas.jpg" },
        { nombre: "Pincho de morcilla", descripcion: "Morcilla con piñones", precio: 3.2, imagen: "morcilla.jpg" },
        { nombre: "Pincho de pimiento", descripcion: "Pimiento relleno de carne", precio: 3.8, imagen: "pimiento.jpg" }
      ]
    ];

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
