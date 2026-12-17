const express = require('express');
const Contact = require('../models/Contact');

const router = express.Router();

// POST /api/contact
router.post('/', async (req, res) => {
  try {
    const entry = await Contact.create(req.body);
    res.status(201).json({ message: 'Message received! Our team will contact you shortly.', entry });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
