const express = require("express");
const router = express.Router();
const db = require("../database");

router.post("/crear", (req, res) => {
  const { nombre, direccion, ciudad, pinchos } = req.body;

  db.run(
    "INSERT INTO bares (nombre, direccion, ciudad) VALUES (?,?,?)",
    [nombre, direccion, ciudad],
    function (err) {
      if (err) return res.json({ ok: false, error: err.message });

      const barId = this.lastID;

      const stmt = db.prepare(
        "INSERT INTO pinchos (bar_id, nombre, descripcion, precio) VALUES (?,?,?,?)"
      );

      pinchos.forEach(p => {
        stmt.run(barId, p.nombre, p.descripcion, p.precio);
      });

      stmt.finalize();
      res.json({ ok: true });
    }
  );
});

module.exports = router;
