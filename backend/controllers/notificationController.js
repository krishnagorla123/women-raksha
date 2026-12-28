let memoryNotifications = [
  {
    notificationId: 'notif_1',
    userId: 'usr_demo_101',
    title: 'Complaint Status Updated',
    message: 'Your complaint RAK-2026-00125 status changed to UNDER REVIEW.',
    type: 'COMPLAINT_STATUS',
    read: false,
    createdAt: new Date('2026-09-06T10:00:00Z')
  },
  {
    notificationId: 'notif_2',
    userId: 'usr_demo_101',
    title: 'SOS Alert Transmitted',
    message: 'Emergency Alert SOS-2026-00125 active. Location coordinates pinned.',
    type: 'EMERGENCY_ALERT',
    read: false,
    createdAt: new Date('2026-09-09T21:30:00Z')
  }
];

const getNotifications = async (req, res) => {
  const userNotifs = memoryNotifications.filter(n => n.userId === req.user.userId || req.user.role === 'admin');
  return res.json({ success: true, notifications: userNotifs });
};

const markNotificationRead = async (req, res) => {
  const { id } = req.params;
  const notif = memoryNotifications.find(n => n.notificationId === id);
  if (notif) {
    notif.read = true;
  }
  return res.json({ success: true, message: 'Notification marked as read.' });
};

const createNotification = (userId, title, message, type) => {
  const notif = {
    notificationId: 'notif_' + Date.now(),
    userId,
    title,
    message,
    type: type || 'SYSTEM',
    read: false,
    createdAt: new Date()
  };
  memoryNotifications.unshift(notif);
  return notif;
};

module.exports = {
  getNotifications,
  markNotificationRead,
  createNotification
};
