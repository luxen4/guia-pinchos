const mongoose = require('mongoose');

const barSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  direccion: { type: String, required: true, trim: true },
  ciudad: { type: String, required: true, trim: true },
  imagen: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Bar', barSchema);
