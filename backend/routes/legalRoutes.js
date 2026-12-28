const express = require('express');
const router = express.Router();
const { getLegalResources, getSupportResources } = require('../controllers/legalController');

router.get('/', getLegalResources);
router.get('/resources', getSupportResources);

module.exports = router;
