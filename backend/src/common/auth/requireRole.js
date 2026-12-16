const jwt = require('jsonwebtoken');
const config = require('../config');

// Përdorimi: router.post('/payments', requireRole('RECEPSIONIST'), handler)
function requireRole(...roles) {
  return (req, res, next) => {
    const token = req.headers.authorization?.replace('Bearer ', '');
    try {
      req.user = jwt.verify(token, config.jwtSecret);
    } catch {
      return res.status(401).json({ error: 'Duhet të kyçesh' });
    }
    if (!roles.includes(req.user.role)) return res.status(403).json({ error: 'Nuk ke leje' });
    next();
  };
}

module.exports = requireRole;
