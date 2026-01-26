require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');

const baresRouter = require('./routes/bares');
const pinchosRouter = require('./routes/pinchos');

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a Atlas
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log('✅ MongoDB Atlas conectado'))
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