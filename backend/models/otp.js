import mongoose from 'mongoose';

const otpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  otp: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: { expires: '5m' } // Automatically delete after 5 minutes
  }
});

// Pre-save hook to lowercase email
otpSchema.pre('save', function(next) {
  this.email = this.email.toLowerCase();
  next();
});

const OTP = mongoose.model('OTP', otpSchema);

export default OTP;