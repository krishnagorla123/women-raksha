const express = require('express');
const router = express.Router();
const { initiateCall, liftCall, getMyCalls, getAdminCalls } = require('../controllers/callController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/initiate', protect, initiateCall);
router.put('/:callId/lift', protect, authorize('admin'), liftCall);
router.get('/my', protect, getMyCalls);
router.get('/admin', protect, authorize('admin'), getAdminCalls);

module.exports = router;
