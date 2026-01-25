const mongoose = require('mongoose');

const pinchoSchema = new mongoose.Schema({
  bar: { type: mongoose.Schema.Types.ObjectId, ref: 'Bar', required: true },
  nombre: { type: String, required: true, trim: true },
  descripcion: { type: String, trim: true },
  precio: { type: Number, required: true, min: 0 },
  imagen: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Pincho', pinchoSchema);
