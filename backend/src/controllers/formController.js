const Form = require('../models/Form');
const User = require('../models/User');
const { airtableRequest } = require('../utils/airtableClient');

// Minimal middleware to attach userId from header for demo purposes
exports.middlewareAttachUser = (req, res, next) => {
  // In prod, use proper auth/JWT. For this demo, accept ?userId or header x-user-id
  req.userId = req.query.userId || req.headers['x-user-id'];
  if(!req.userId) return res.status(401).json({ error: 'missing user context (x-user-id header or ?userId)' });
  next();
};

exports.createForm = async (req, res) => {
  const body = req.body;
  if(!body.airtableBaseId || !body.airtableTableId || !Array.isArray(body.questions)) return res.status(400).json({ error: 'invalid payload' });
  for(const q of body.questions){
    if(!q.airtableFieldId || !q.questionKey) return res.status(400).json({ error: 'question missing keys' });
    if(!['short_text','long_text','single_select','multi_select','attachment'].includes(q.type)) {
      return res.status(400).json({ error: 'unsupported field type: ' + q.type });
    }
  }
  const form = await Form.create({ ownerId: req.userId, ...body });
  res.json(form);
};

exports.getForm = async (req, res) => {
  const form = await Form.findById(req.params.formId);
  if(!form) return res.status(404).json({ error: 'not found' });
  res.json(form);
};

module.exports = exports;
