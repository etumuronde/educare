const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['student', 'teacher', 'admin'], default: 'student' },
  progress: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Class' }]
});
module.exports = mongoose.model('User', UserSchema);