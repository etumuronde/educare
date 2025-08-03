const mongoose = require('mongoose');
const QuizSchema = new mongoose.Schema({
  class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
  title: String,
  questions: [{
    question: String,
    options: [String],
    answer: Number // index of correct option
  }]
});
module.exports = mongoose.model('Quiz', QuizSchema);