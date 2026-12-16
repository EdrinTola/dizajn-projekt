const express = require('express');
const requireRole = require('../../common/auth/requireRole');

// M2 (Endi). Rrugët:
//   POST /reservations, POST /reservations/:id/cancel   (ANETAR ose RECEPSIONIST)
//   POST /reservations/:id/attendance                   (TRAJNER ose RECEPSIONIST)
//   GET /classes/:id/participants                       (TRAJNER ose RECEPSIONIST)
module.exports = function bookingController(bookingService) {
  const router = express.Router();
  router.get('/reservations/health', (req, res) => res.json({ module: 'booking' }));
  return router;
};
