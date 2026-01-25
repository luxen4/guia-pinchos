const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());



const mongoose = require('mongoose');
const baresRouter = require('./routes/bares');
const pinchosRouter = require('./routes/pinchos');


mongoose.connect('mongodb://127.0.0.1:27017/ruta-pinchos')
  .then(() => console.log('✅ MongoDB conectado'))
  .catch(err => console.error(err));

app.use(express.json());
app.use('/api/bares', baresRouter);
app.use('/api/pinchos', pinchosRouter);
app.listen(3000, () => console.log('Servidor escuchando en http://localhost:3000'));
