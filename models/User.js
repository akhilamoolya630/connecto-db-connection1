const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  firstName:   { type: String, required: true, trim: true },
  lastName:    { type: String, required: true, trim: true },
  email:       { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:    { type: String, required: true },
  role:        { type: String, enum: ['student', 'company'], required: true },
  // student fields
  college:     { type: String, trim: true },
  // company fields
  companyName: { type: String, trim: true },
  // profile fields (filled later)
  phone:       { type: String, default: '' },
  branch:      { type: String, default: '' },
  yearOfStudy: { type: String, default: '' },
  linkedin:    { type: String, default: '' },
  github:      { type: String, default: '' },
  bio:         { type: String, default: '' },
  skills:      { type: [String], default: [] },
}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password
userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model('User', userSchema);
