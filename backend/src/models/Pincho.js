const PinchoSchema = new mongoose.Schema({
  nombre: String,
  descripcion: String,
  imagen: String,
  precio: Number,
  bar_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bar"
  },
  categoria: String,   // carne, pescado, vegetariano…
  votos: Number
});
