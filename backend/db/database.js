const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

// Detectar Render
const isRender = !!process.env.PORT;

// Directorio BD
const dbDir = isRender
  ? path.join(__dirname, "..", "data")
  : __dirname;

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Ruta BD
const dbPath = isRender
  ? path.join(dbDir, "database.sqlite")
  : path.join(dbDir, "pinchos.db");

console.log("📦 Ruta BD:", dbPath);

// Conexión (SIN callback)
const db = new Database(dbPath);

console.log("✅ SQLite conectado");

// Crear tablas
db.exec(`
  CREATE TABLE IF NOT EXISTS bares (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT,
    direccion TEXT,
    ciudad TEXT
  );

  CREATE TABLE IF NOT EXISTS pinchos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bar_id INTEGER,
    nombre TEXT,
    descripcion TEXT,
    precio REAL,
    imagen TEXT,
    FOREIGN KEY(bar_id) REFERENCES bares(id)
  );
`);

module.exports = db;
