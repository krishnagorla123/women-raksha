const express = require('express');
const router = express.Router();
const { createComplaint, getComplaints, getComplaintById, updateComplaintStatus } = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

router.post('/', protect, upload.single('evidenceFile'), createComplaint);
router.get('/', protect, getComplaints);
router.get('/my', protect, getComplaints);
router.get('/admin', protect, authorize('admin'), getComplaints);
router.get('/:id', protect, getComplaintById);
router.put('/:id/status', protect, authorize('admin'), updateComplaintStatus);
router.post('/:id/response', protect, authorize('admin'), updateComplaintStatus);

module.exports = router;
