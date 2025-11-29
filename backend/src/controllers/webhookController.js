const ResponseModel = require('../models/Response');

exports.airtableWebhook = async (req, res) => {
  try {
    const event = req.body;
    const recordId = (event.record && event.record.id) || (event.trigger && event.trigger.recordId) || event.recordId;
    if(!recordId) return res.status(400).send('no record id');

    if(event.trigger && event.trigger.type === 'deleteRecord') {
      await ResponseModel.findOneAndUpdate({ airtableRecordId: recordId }, { deletedInAirtable: true });
    } else {
      // For demo: mark updatedAt. In production map fields back to answers using form mapping.
      await ResponseModel.findOneAndUpdate({ airtableRecordId: recordId }, { updatedAt: new Date() }, { upsert: false });
    }
    res.json({ ok: true });
  } catch(err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
