require('dotenv').config();          // Cargar variables .env
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

const baresRouter = require('./routes/bares');
const pinchosRouter = require('./routes/pinchos');

const app = express();

// --- CORS ---
app.use(cors());

// --- Servir archivos estáticos (CSS, fuentes, imágenes) ---
app.use('/css', express.static(path.join(__dirname, '../frontend/css')));
app.use('/fonts', express.static(path.join(__dirname, '../frontend/css/fonts')));
app.use('/images', express.static(path.join(__dirname, '../frontend/images')));

// --- Content Security Policy para fuentes y estilos ---
app.use((req, res, next) => {
  res.setHeader("Content-Security-Policy", 
    "default-src 'self'; " +
    "script-src 'self'; " +
    "style-src 'self' 'unsafe-inline'; " +
    "font-src 'self'; " +
    "img-src 'self' data:; " +
    "connect-src 'self';"
  );
  next();
});

// --- JSON middleware ---
app.use(express.json());

// --- Rutas API ---
app.use('/api/bares', baresRouter);
app.use('/api/pinchos', pinchosRouter);

// --- Conexión a MongoDB ---
const MONGO_URL = process.env.MONGO_URL || process.env.MONGO_URL_LOCAL;
mongoose.connect(MONGO_URL)
  .then(() => console.log('✅ MongoDB conectado'))
  .catch(err => {
    console.error('❌ Error al conectar MongoDB:', err.message);
    process.exit(1);
  });

// --- Puerto ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
