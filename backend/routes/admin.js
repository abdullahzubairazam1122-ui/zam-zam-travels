const express = require('express');
const User = require('../models/User');
const Package = require('../models/Package');
const Booking = require('../models/Booking');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/admin/stats
router.get('/stats', protect, adminOnly, async (req, res) => {
  try {
    const totalCustomers = await User.countDocuments({ role: 'customer' });
    const totalPackages = await Package.countDocuments();
    const bookings = await Booking.find();
    const totalBookings = bookings.length;
    const totalRevenue = bookings
      .filter((b) => b.status !== 'Cancelled' && b.status !== 'Rejected')
      .reduce((sum, b) => sum + b.totalPrice, 0);

    // Monthly revenue sample aggregation for Recharts
    const monthlyRevenue = [
      { month: 'Jul', revenue: 4200 },
      { month: 'Aug', revenue: 5800 },
      { month: 'Sep', revenue: 5100 },
      { month: 'Oct', revenue: 6900 },
      { month: 'Nov', revenue: 8400 },
      { month: 'Dec', revenue: totalRevenue || 7200 },
    ];

    res.json({ totalCustomers, totalPackages, totalBookings, totalRevenue, monthlyRevenue });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/admin/customers
router.get('/customers', protect, adminOnly, async (req, res) => {
  try {
    const customers = await User.find({ role: 'customer' }).select('-password').sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
