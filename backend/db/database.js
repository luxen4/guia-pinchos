/*const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "pinchos.db");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error al conectar SQLite", err);
  } else {
    console.log("SQLite conectado correctamente");
  }
});*/



const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "..", "data", "database.sqlite");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("❌ Error abriendo la BD:", err.message);
  } else {
    console.log("✅ Base de datos SQLite conectada");
  }
});










db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS bares (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT,
      direccion TEXT,
      ciudad TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS pinchos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      bar_id INTEGER,
      nombre TEXT,
      descripcion TEXT,
      precio REAL,
      imagen TEXT,
      FOREIGN KEY(bar_id) REFERENCES bares(id)
    )
  `);
});

module.exports = db;
