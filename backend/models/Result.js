const mongoose = require('mongoose');
const ResultSchema = new mongoose.Schema({
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz' },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  score: Number,
  responses: [Number]
});
module.exports = mongoose.model('Result', ResultSchema);