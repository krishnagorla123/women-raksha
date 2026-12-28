const express = require('express');
const router = express.Router();
const { getAdminAnalytics, getAuditLogs, getAllUsers } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect, authorize('admin'));

router.get('/analytics', getAdminAnalytics);
router.get('/stats', getAdminAnalytics);
router.get('/audit-logs', getAuditLogs);
router.get('/users', getAllUsers);

module.exports = router;
