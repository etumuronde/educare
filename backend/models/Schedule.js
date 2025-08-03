const mongoose = require('mongoose');
const ScheduleSchema = new mongoose.Schema({
  class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
  startTime: Date,
  endTime: Date,
  recurring: { type: Boolean, default: false }
});
module.exports = mongoose.model('Schedule', ScheduleSchema);