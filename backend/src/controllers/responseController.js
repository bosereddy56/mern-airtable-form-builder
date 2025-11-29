const ResponseModel = require('../models/Response');
const Form = require('../models/Form');
const User = require('../models/User');
const axios = require('axios');

exports.submitResponse = async (req, res) => {
  const { formId } = req.params;
  const answers = req.body.answers || {};
  const form = await Form.findById(formId);
  if(!form) return res.status(404).json({ error: 'form not found' });

  // basic validation
  for(const q of form.questions){
    const val = answers[q.questionKey];
    if(q.required && (val === undefined || val === null || val === '')) {
      return res.status(400).json({ error: `${q.questionKey} is required` });
    }
    if(q.type === 'single_select' && val && !q.options.includes(val)) return res.status(400).json({ error: 'invalid option' });
    if(q.type === 'multi_select' && val) {
      if(!Array.isArray(val)) return res.status(400).json({ error: 'expect array' });
      for(const v of val) if(!q.options.includes(v)) return res.status(400).json({ error: 'invalid multi option' });
    }
  }

  // create airtable record if owner has token (best-effort)
  let airtableRecordId = null;
  try {
    const owner = await User.findById(form.ownerId);
    if(owner && owner.accessToken) {
      const fieldsObj = {};
      form.questions.forEach(q=>{
        const v = answers[q.questionKey];
        if(v === undefined) return;
        // For attachments expect array of {url: string}
        fieldsObj[q.airtableFieldId] = v;
      });
      const airtableUrl = `${process.env.AIRTABLE_API_BASE || 'https://api.airtable.com'}/v0/${form.airtableBaseId}/${encodeURIComponent(form.airtableTableId)}`;
      const resp = await axios.post(airtableUrl, { fields: fieldsObj }, { headers: { Authorization: `Bearer ${owner.accessToken}` } });
      airtableRecordId = resp.data && resp.data.id;
    }
  } catch(err){
    console.warn('Airtable save failed (non-fatal):', err?.response?.data || err.message);
  }

  const saved = await ResponseModel.create({ formId: form._id, airtableRecordId, answers });
  res.json(saved);
};

exports.listResponses = async (req, res) => {
  const { formId } = req.params;
  const list = await ResponseModel.find({ formId }).sort({ createdAt: -1 }).limit(100);
  res.json(list);
};
