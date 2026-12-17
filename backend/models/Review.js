const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    packageTitle: { type: String, default: 'General Experience' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Review', reviewSchema);
