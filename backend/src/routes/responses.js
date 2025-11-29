const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/responseController');

router.post('/:formId/submit', ctrl.submitResponse);
router.get('/:formId', ctrl.listResponses);

module.exports = router;
