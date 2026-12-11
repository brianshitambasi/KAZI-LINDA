const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true, minlength: 20 },
  employerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  country: { type: String, required: true, default: 'Kenya' },
  city: { type: String, required: true }, // We will use this for the County
  salary: { type: Number, required: true, min: 1 },
  salaryCurrency: { type: String, default: 'KES' },
  salaryPeriod: { type: String, enum: ['monthly', 'weekly', 'hourly'], default: 'monthly' },
  accommodation: { type: String, enum: ['provided', 'allowance', 'none'], default: 'none' },
  food: { type: String, enum: ['provided', 'allowance', 'none'], default: 'none' },
  medicalInsurance: { type: Boolean, default: false },
  workingHours: { type: String },
  daysOff: { type: String, default: '1 day/week' },
  contractDuration: { type: Number, required: true },
  benefits: [{ type: String }],
  requirements: [{ type: String }],
  // 🔥 REMOVED ENUM: Now any job type can be added
  category: { type: String, required: true, default: 'General' }, 
  isVerified: { type: Boolean, default: false }, // Jobs are hidden until Admin verifies
  isActive: { type: Boolean, default: true },
  views: { type: Number, default: 0 }
}, { timestamps: true });

jobSchema.index({ title: 'text', description: 'text', country: 'text' });
module.exports = mongoose.model('Job', jobSchema);
