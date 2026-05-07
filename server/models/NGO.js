const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const NGOSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Organization name is required'],
      trim: true,
    },
    registrationNumber: {
      type: String,
      required: [true, 'Registration number is required'],
      unique: true,
      trim: true,
    },
    yearEstablished: {
      type: Number,
      min: 1800,
      max: new Date().getFullYear(),
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
    },
    contact: {
      type: String,
      required: [true, 'Contact number is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false,
    },
    description: {
      type: String,
      required: [true, 'Organization description is required'],
    },
    acceptedTypes: {
      type: [String],
      enum: ['Clothes', 'Food', 'Books', 'Medicine', 'Electronics', 'Furniture'],
      default: [],
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    emoji: { type: String, default: '🏢' },
    color: { type: String, default: '#EAF3DE' },
    role: { type: String, default: 'ngo' },
  },
  { timestamps: true }
);

// Hash password before saving
NGOSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password
NGOSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('NGO', NGOSchema);
