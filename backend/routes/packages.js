const express = require('express');
const Package = require('../models/Package');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/packages (with optional search, category, maxPrice)
router.get('/', async (req, res) => {
  try {
    const { search, category, maxPrice } = req.query;
    const query = {};
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { destination: { $regex: search, $options: 'i' } },
      ];
    }
    if (category && category !== 'All') query.category = category;
    if (maxPrice) query.price = { $lte: Number(maxPrice) };

    const packages = await Package.find(query).sort({ createdAt: -1 });
    res.json(packages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/packages/:id
router.get('/:id', async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) return res.status(404).json({ message: 'Package not found' });
    res.json(pkg);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/packages (Admin)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const pkg = await Package.create(req.body);
    res.status(201).json(pkg);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/packages/:id (Admin)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const pkg = await Package.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!pkg) return res.status(404).json({ message: 'Package not found' });
    res.json(pkg);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/packages/:id (Admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Package.findByIdAndDelete(req.params.id);
    res.json({ message: 'Package deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
