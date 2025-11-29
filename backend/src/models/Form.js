const mongoose = require('mongoose');
const QuestionSchema = new mongoose.Schema({
  questionKey: { type: String, required: true },
  airtableFieldId: { type: String, required: true },
  label: { type: String },
  type: { type: String }, // short_text, long_text, single_select, multi_select, attachment
  required: { type: Boolean, default: false },
  options: { type: [String], default: [] },
  conditionalRules: { type: Object, default: null }
});

const FormSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  airtableBaseId: { type: String, required: true },
  airtableTableId: { type: String, required: true },
  title: { type: String },
  questions: [QuestionSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Form', FormSchema);
