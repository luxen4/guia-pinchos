const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("src/public"));

app.use("/api/bares", require("./routes/bares.routes"));

module.exports = app;
