const mongoose = require('mongoose');

// URL de conexión local
const mongoLocal = 'mongodb://127.0.0.1:27017/ruta-pinchos';

// URL de producción (puedes usar variable de entorno)
const mongoProd = process.env.MONGODB_URI || mongoLocal;

// Opciones de Mongoose
const options = {
  useNewUrlParser: true,
  useUnifiedTopology: true
};

mongoose.connect(mongoProd, options)
  .then(() => console.log('✅ MongoDB conectado en', mongoProd))
  .catch(err => {
    console.error('❌ Error al conectar MongoDB:', err.message);
    process.exit(1); // salir si falla la conexión
  });

module.exports = mongoose;
