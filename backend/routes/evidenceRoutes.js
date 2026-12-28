const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { uploadEvidence, getEvidenceList, getEvidenceFile, deleteEvidence } = require('../controllers/evidenceController');
const { authenticateUser } = require('../middleware/auth');

router.post('/upload', authenticateUser, upload.single('file'), uploadEvidence);
router.get('/', authenticateUser, getEvidenceList);
router.get('/:id', authenticateUser, getEvidenceFile);
router.delete('/:id', authenticateUser, deleteEvidence);

module.exports = router;
