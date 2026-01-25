const express = require('express');
const router = express.Router();
const Bar = require('../models/bar');

router.get('/', async (req, res) => {
  try {
    const bares = await Bar.find();
    res.json(bares);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
