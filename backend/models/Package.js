const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    destination: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Domestic', 'International', 'Umrah', 'Honeymoon', 'Family'],
      default: 'International',
    },
    price: { type: Number, required: true },
    duration: { type: String, required: true },
    travelDates: { type: [String], default: ['2027-01-15', '2027-02-20', '2027-03-10'] },
    image: { type: String, required: true },
    description: { type: String, required: true },
    highlights: { type: [String], default: [] },
    availableSlots: { type: Number, default: 20 },
    rating: { type: Number, default: 4.8 },
    reviewsCount: { type: Number, default: 12 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Package', packageSchema);
