const mongoose = require("mongoose");

const PinchoSchema = new mongoose.Schema({
  nombre: String,
  descripcion: String,
  precio: Number,
  imagen: String
});

const BarSchema = new mongoose.Schema({
  nombre: String,
  direccion: String,
  ciudad: String,
  imagen: String,
  pinchos: [PinchoSchema]
});

module.exports = mongoose.model("Bar", BarSchema);
