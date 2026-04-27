const express = require('express');
const router  = express.Router();
const { visitors, newId } = require('../data');
const { protect, adminOnly } = require('../middleware/auth');

// Track visit
router.post('/track', (req, res) => {
  const { sessionId, page, userAgent = '' } = req.body;
  if (!sessionId) return res.json({ success: true });
  const device = /mobile/i.test(userAgent) ? 'Mobile' : /tablet/i.test(userAgent) ? 'Tablet' : 'Desktop';
  const existing = visitors.find(v => v.sessionId === sessionId);
  if (existing) {
    existing.pageCount += 1;
    existing.isOnline = true;
    existing.lastActive = new Date();
  } else {
    visitors.unshift({ _id: newId('v'), sessionId, name: 'Guest', email: '', ip: req.headers['x-forwarded-for'] || '0.0.0.0', device, pageCount: 1, isOnline: true, lastActive: new Date(), city: 'Unknown', createdAt: new Date() });
  }
  res.json({ success: true });
});

// Link visitor to logged-in user
router.post('/link', protect, (req, res) => {
  const { sessionId } = req.body;
  const v = visitors.find(x => x.sessionId === sessionId);
  if (v) { v.name = req.user.name; v.email = req.user.email; v.userId = req.user._id; }
  res.json({ success: true });
});

// Admin: get all visitors
router.get('/', protect, adminOnly, (req, res) => {
  // Mark stale visitors offline
  const staleTime = Date.now() - 5 * 60 * 1000;
  visitors.forEach(v => { if (new Date(v.lastActive).getTime() < staleTime) v.isOnline = false; });
  const onlineCount = visitors.filter(v => v.isOnline).length;
  res.json({ success: true, visitors: visitors.slice(0, 100), onlineCount });
});

module.exports = router;
