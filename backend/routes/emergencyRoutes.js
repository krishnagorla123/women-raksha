const express = require('express');
const router = express.Router();
const { 
  createSOSAlert, 
  getEmergencies, 
  updateEmergencyStatus,
  updateLiveLocation
} = require('../controllers/emergencyController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, createSOSAlert);
router.get('/', protect, getEmergencies);
router.get('/my', protect, getEmergencies);
router.get('/admin', protect, authorize('admin'), getEmergencies);
router.put('/:id/status', protect, authorize('admin'), updateEmergencyStatus);
router.put('/:id/cancel', protect, (req, res, next) => {
  req.body.status = 'CANCELLED';
  updateEmergencyStatus(req, res, next);
});
router.post('/live-location', protect, updateLiveLocation);

module.exports = router;
