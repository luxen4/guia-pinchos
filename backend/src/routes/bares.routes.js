const express = require("express");
const router = express.Router();
const Bar = require("../models/Bar");

// Obtener un bar por ID
router.get("/:id", async (req, res) => {
  try {
    const bar = await Bar.findById(req.params.id);
    res.json(bar);
  } catch (error) {
    res.status(404).json({ error: "Bar no encontrado" });
  }
});

module.exports = router;
