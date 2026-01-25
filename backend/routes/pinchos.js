const express = require('express');
const router = express.Router();
const Pincho = require('../models/pincho');

// GET /api/pinchos?bar=<id>
router.get('/', async (req, res) => {
  try {
    const { bar } = req.query;           // <-- tomamos la query bar
    const filtro = bar ? { bar } : {};   // <-- si hay bar filtramos
    const pinchos = await Pincho.find(filtro).populate('bar'); // <-- populate opcional
    res.json(pinchos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// Obtener un pincho por ID
router.get('/:id', async (req, res) => {
  try {
    const pincho = await Pincho.findById(req.params.id).populate('bar');
    if (!pincho) return res.status(404).json({ error: 'Pincho no encontrado' });
    res.json(pincho);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



module.exports = router;
