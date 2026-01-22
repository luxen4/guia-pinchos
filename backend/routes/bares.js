console.log("🔥 RUTAS DE BARES CARGADAS");
const express = require("express");
const router = express.Router();
const db = require("../db/database");
const controller = require("../controllers/baresController");

// GET
router.get("/", controller.getBares);
router.get("/:id", controller.getBarConPinchos);

// POST
router.post("/crear", (req, res) => {
  const { nombre, direccion, ciudad, pinchos = [] } = req.body;

  if (!nombre || !direccion || !ciudad) {
    return res.status(400).json({ ok: false, error: "Datos incompletos" });
  }

  db.run(
    "INSERT INTO bares (nombre, direccion, ciudad) VALUES (?,?,?)",
    [nombre, direccion, ciudad],
    function (err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ ok: false, error: err.message });
      }

      const barId = this.lastID;

      if (pinchos.length === 0) {
        return res.json({ ok: true, barId });
      }

      const stmt = db.prepare(
        "INSERT INTO pinchos (bar_id, nombre, descripcion, precio) VALUES (?,?,?,?)"
      );

      pinchos.forEach(p => {
        stmt.run(
          barId,
          p.nombre,
          p.descripcion || "",
          p.precio || 0
        );
      });

      stmt.finalize();
      res.json({ ok: true, barId });
    }
  );
});

// DELETE
router.delete("/:id", controller.eliminarBar);


module.exports = router;
