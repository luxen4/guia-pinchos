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







// Configuración de Content Security Policy (CSP)
app.use((req, res, next) => {
  res.setHeader("Content-Security-Policy", "default-src 'none'; font-src 'self' https://guia-pinchos.onrender.com;");
  next();
});







const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
