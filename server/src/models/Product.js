const mongoose = require('mongoose');

/**
 * Product Schema (Hinglish guide):
 * Har product ke liye core info ke saath ab Problem, Solution, Supported Protocols,
 * Multiple Photos gallery, Demo Video (upload ya YouTube link) aur Coming Soon
 * status directly Admin Panel (/admin/products) se manage hota hai.
 */
module.exports = mongoose.model('Product', new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, unique: true, index: true },
  category: { type: String, default: 'General', index: true },
  summary: { type: String, default: '' },
  description: { type: String, default: '' },
  purpose: { type: String, default: '' },
  positioning: { type: String, default: '' },
  problem: { type: String, default: '' },
  solution: { type: String, default: '' },
  protocols: { type: [String], default: [] },
  features: { type: [String], default: [] },
  buildsOn: { type: String, default: '' },
  image: { type: String, default: '' },
  photos: { type: [String], default: [] },
  video: { type: String, default: '' },
  videoUrl: { type: String, default: '' },
  specs: { type: [{ label: String, value: String }], default: [] },
  comingSoon: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
  published: { type: Boolean, default: true },
}, { timestamps: true }));
