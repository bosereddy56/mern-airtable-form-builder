const mongoose = require('mongoose');
const ResponseSchema = new mongoose.Schema({
  formId: { type: mongoose.Schema.Types.ObjectId, ref: 'Form', required: true },
  airtableRecordId: { type: String },
  answers: { type: Object },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  deletedInAirtable: { type: Boolean, default: false }
});
module.exports = mongoose.model('Response', ResponseSchema);
