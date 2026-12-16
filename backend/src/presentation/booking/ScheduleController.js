const express = require('express');
const requireRole = require('../../common/auth/requireRole');

// M2 (Endi). Rrugët:
//   POST /rooms, POST /classes, PUT /classes/:id, POST /classes/:id/cancel  (RECEPSIONIST)
//   GET /classes?from=&to=, GET /classes/:id                                (çdo përdorues i kyçur)
module.exports = function scheduleController(scheduleService) {
  const router = express.Router();
  router.get('/schedule/health', (req, res) => res.json({ module: 'schedule' }));
  return router;
};
