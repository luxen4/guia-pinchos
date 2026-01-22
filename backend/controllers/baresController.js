const db = require("../db/database");

// Listar bares
exports.getBares = (req, res) => {
  db.all("SELECT * FROM bares", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};



// Bar con pinchos
exports.getBarConPinchos = (req, res) => {
  const id = req.params.id;

  db.get("SELECT * FROM bares WHERE id = ?", [id], (err, bar) => {
    if (err || !bar) return res.status(404).json({ error: "Bar no encontrado" });

    db.all("SELECT * FROM pinchos WHERE bar_id = ?", [id], (err, pinchos) => {
      if (err) return res.status(500).json(err);

      bar.pinchos = pinchos;
      res.json(bar);
    });
  });
};





exports.crearBarConPinchos = (req, res) => {
  const { nombre, direccion, ciudad, pinchos } = req.body;

  if (!nombre || !direccion || !ciudad) {
    return res.status(400).json({ error: "Datos incompletos del bar" });
  }

  // Insertar bar
  db.run(
    "INSERT INTO bares (nombre, direccion, ciudad) VALUES (?,?,?)",
    [nombre, direccion, ciudad],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      const barId = this.lastID;

      if (Array.isArray(pinchos) && pinchos.length) {
        const stmt = db.prepare(
          "INSERT INTO pinchos (bar_id, nombre, descripcion, precio) VALUES (?,?,?,?)"
        );

        pinchos.slice(0, 5).forEach(p => {
          stmt.run(barId, p.nombre, p.descripcion, p.precio);
        });

        stmt.finalize(err2 => {
          if (err2) console.error(err2);
          res.json({ success: true, barId });
        });
      } else {
        res.json({ success: true, barId });
      }
    }
  );
};


// Eliminar un bar (y sus pinchos)
exports.eliminarBar = (req, res) => {
  const id = req.params.id;

  db.run("DELETE FROM pinchos WHERE bar_id = ?", [id], function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ ok: false, error: err.message });
    }

    db.run("DELETE FROM bares WHERE id = ?", [id], function(err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ ok: false, error: err.message });
      }

      if (this.changes === 0) {
        return res.status(404).json({ ok: false, error: "Bar no encontrado" });
      }

      res.json({ ok: true });
    });
  });
};