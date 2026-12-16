const express = require('express');
const requireRole = require('../../common/auth/requireRole');

// M1 (Edrin). Rrugët (RECEPSIONIST përveç ku thuhet ndryshe):
//   POST /members, PUT /members/:id
//   POST /plans, PUT /plans/:id
//   POST /subscriptions, POST /subscriptions/:id/cancel
//   POST /subscriptions/:id/payments
module.exports = function membershipController(membershipService) {
  const router = express.Router();
  router.get('/health', (req, res) => res.json({ module: 'membership' }));
  return router;
};
