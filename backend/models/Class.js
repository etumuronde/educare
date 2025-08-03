const mongoose = require('mongoose');
const ClassSchema = new mongoose.Schema({
  title: String,
  description: String,
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  videos: [String], // URLs
  materials: [String], // URLs or descriptions
  streaming: {
    type: { type: String, enum: ['youtube', 'zoom', 'webrtc'], default: 'youtube' },
    url: String
  }
});
module.exports = mongoose.model('Class', ClassSchema);