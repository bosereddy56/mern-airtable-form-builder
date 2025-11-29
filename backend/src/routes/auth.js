const express = require('express');
const router = express.Router();
const { airtableCallback } = require('../controllers/authController');

router.get('/airtable/callback', airtableCallback);
module.exports = router;
