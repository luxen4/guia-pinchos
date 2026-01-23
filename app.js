const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const baresRoutes = require("./backend/routes/bares");
app.use("/api/bares", baresRoutes);

/*
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});*/

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor funcionando en puerto ${PORT}`);
});