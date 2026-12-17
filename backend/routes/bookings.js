const express = require('express');
const Booking = require('../models/Booking');
const Package = require('../models/Package');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// POST /api/bookings (Customer creates booking)
router.post('/', protect, async (req, res) => {
  try {
    const { packageId, travelDate, travelers, passengerName, passengerPhone, notes, paymentMethod, advancePaid } = req.body;
    const pkg = await Package.findById(packageId);
    if (!pkg) return res.status(404).json({ message: 'Package not found' });

    const count = Number(travelers) || 1;
    const totalPrice = pkg.price * count;
    const advance = Math.min(Number(advancePaid) || 0, totalPrice);
    const remainingBalance = totalPrice - advance;
    const paymentStatus = advance >= totalPrice ? 'Verified' : advance > 0 ? 'Partial' : 'Pending';

    const bookingId = 'ZZT-' + Math.floor(100000 + Math.random() * 900000);

    const booking = await Booking.create({
      bookingId,
      user: req.user._id,
      package: pkg._id,
      travelDate,
      travelers: count,
      passengerName,
      passengerPhone,
      notes,
      totalPrice,
      advancePaid: advance,
      remainingBalance,
      paymentMethod: paymentMethod || 'Bank Transfer',
      paymentStatus,
    });

    const populated = await booking.populate('package', 'title destination price duration image');
    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/bookings/my (Customer's own bookings)
router.get('/my', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('package', 'title destination price duration image')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/bookings/:id/cancel (Customer cancels booking)
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user._id });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    booking.status = 'Cancelled';
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/bookings (Admin: all bookings)
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email phone')
      .populate('package', 'title destination price')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/bookings/:id/status (Admin approve/reject/payment verify)
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (status) booking.status = status;
    if (paymentStatus) booking.paymentStatus = paymentStatus;
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
