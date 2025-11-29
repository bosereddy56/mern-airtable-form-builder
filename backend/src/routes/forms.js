const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/formController');

router.post('/', ctrl.middlewareAttachUser, ctrl.createForm);
router.get('/:formId', ctrl.middlewareAttachUser, ctrl.getForm);
module.exports = router;
