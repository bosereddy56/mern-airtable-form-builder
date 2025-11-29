const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  airtableUserId: { type: String, required: true, unique: true },
  profile: { type: Object },
  accessToken: { type: String },
  refreshToken: { type: String },
  loginAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('User', UserSchema);
