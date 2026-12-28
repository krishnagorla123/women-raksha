const express = require('express');
const router = express.Router();
const { getNotifications, markNotificationRead } = require('../controllers/notificationController');
const { authenticateUser } = require('../middleware/auth');

router.get('/', authenticateUser, getNotifications);
router.put('/:id/read', authenticateUser, markNotificationRead);

module.exports = router;
