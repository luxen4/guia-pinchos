const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const fs = require("fs");

// Render usa PORT → podemos detectarlo
const isRender = !!process.env.PORT;

// Ruta de la base de datos
const dbDir = isRender
  ? path.join(__dirname, "..", "data")
  : __dirname;

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbPath = isRender
  ? path.join(dbDir, "database.sqlite")
  : path.join(dbDir, "pinchos.db");

console.log("📦 Ruta BD:", dbPath);

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("❌ Error al abrir SQLite:", err.message);
    process.exit(1); // ⛔ para ver el error claro
  } else {
    console.log("✅ SQLite conectado");
  }
});

// Crear tablas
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
