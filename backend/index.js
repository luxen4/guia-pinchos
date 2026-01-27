require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');

const baresRouter = require('./routes/bares');
const pinchosRouter = require('./routes/pinchos');

const app = express();
app.use(cors());
app.use(express.json());

// Detectar si estamos en producción
// Render y otras plataformas suelen poner process.env.NODE_ENV = 'production'
// Localmente suele estar undefined o 'development'
const isProduction = process.env.NODE_ENV === 'production';

// Elegir la URL según el entorno
const mongoURL = isProduction 
  ? process.env.MONGO_URL      // Atlas / producción
  : process.env.MONGO_URL_LOCAL; // Local

// Conexión a MongoDB
mongoose.connect(mongoURL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log(`✅ MongoDB conectado (${isProduction ? 'producción' : 'local'})`))
.catch(err => console.error('❌ Error al conectar MongoDB:', err));


// Rutas
app.use('/api/bares', baresRouter);
app.use('/api/pinchos', pinchosRouter);

// Servir frontend (opcional)
app.use(express.static('frontend'));



const path = require('path');

// Servir el frontend (index.html, pincho.html, etc.)
app.use(express.static(path.join(__dirname, '../frontend')));

// Para cualquier ruta que no sea API, devolver index.html (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));