const mongoose = require('mongoose');

const DonationSchema = new mongoose.Schema(
  {
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    donorName: { type: String, required: true },
    donorContact: { type: String },
    ngo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'NGO',
      required: true,
    },
    ngoName: { type: String, required: true },
    donationType: {
      type: String,
      enum: ['Clothes', 'Food', 'Books', 'Medicine', 'Electronics', 'Furniture'],
      required: [true, 'Donation type is required'],
    },
    message: {
      type: String,
      required: [true, 'Please describe what you want to donate'],
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'completed', 'rejected'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Donation', DonationSchema);
