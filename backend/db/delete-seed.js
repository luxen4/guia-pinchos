const db = require("./database");

db.serialize(() => {

  // Borrar primero los pinchos (dependen de bares)
  db.run("DELETE FROM pinchos", function (err) {
    if (err) {
      console.error("❌ Error borrando pinchos:", err.message);
    } else {
      console.log(`🍢 Pinchos eliminados: ${this.changes}`);
    }
  });

  // Borrar los bares
  db.run("DELETE FROM bares", function (err) {
    if (err) {
      console.error("❌ Error borrando bares:", err.message);
    } else {
      console.log(`🍺 Bares eliminados: ${this.changes}`);
    }
  });

  // Resetear contadores autoincrement (opcional pero recomendable)
  db.run("DELETE FROM sqlite_sequence", function (err) {
    if (err) {
      console.warn("⚠️ No se pudo resetear el autoincrement:", err.message);
    } else {
      console.log("🔁 Autoincrement reseteado");
    }
  });

});

db.close(() => {
  console.log("✅ Base de datos limpiada correctamente");
});
