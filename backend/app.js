console.log("🚀 APP.JS ARRANCANDO");
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const baresRoutes = require("./routes/bares");
app.use("/api/bares", baresRoutes);

const PORT = 3000;
console.log("🟢 LLEGANDO A LISTEN");
app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});

