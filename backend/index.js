require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
const mongoose = require('mongoose');
const baresRouter = require('./routes/bares');
const pinchosRouter = require('./routes/pinchos');

// Comprobamos si estamos en producción o en desarrollo
const isProduction = process.env.NODE_ENV === 'production';

// Seleccionamos la URL de conexión según el entorno
const mongoUrl = isProduction ? process.env.MONGO_URL : process.env.MONGO_URL_LOCAL;

mongoose.connect(mongoUrl)
  .then(() => {
    console.log(`✅ MongoDB conectado en ${isProduction ? 'Producción' : 'Desarrollo'}`);
  })
  .catch(err => console.error('❌ Error al conectar MongoDB:', err));

app.use(express.json());
app.use('/api/bares', baresRouter);
app.use('/api/pinchos', pinchosRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
