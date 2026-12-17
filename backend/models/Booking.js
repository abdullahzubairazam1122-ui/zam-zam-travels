const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    bookingId: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    package: { type: mongoose.Schema.Types.ObjectId, ref: 'Package', required: true },
    travelDate: { type: String, required: true },
    travelers: { type: Number, required: true, min: 1 },
    passengerName: { type: String, required: true },
    passengerPhone: { type: String, required: true },
    notes: { type: String, default: '' },
    totalPrice: { type: Number, required: true },
    advancePaid: { type: Number, default: 0 },
    remainingBalance: { type: Number, required: true },
    paymentMethod: {
      type: String,
      enum: ['Cash', 'Bank Transfer'],
      default: 'Bank Transfer',
    },
    paymentStatus: {
      type: String,
      enum: ['Pending', 'Partial', 'Verified'],
      default: 'Pending',
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected', 'Cancelled'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
