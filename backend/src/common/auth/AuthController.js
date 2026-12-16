const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config');
const { pool } = require('../db');

const router = express.Router();

router.post('/login', async (req, res) => {
  const { username, password } = req.body ?? {};
  if (typeof username !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Shkruaj përdoruesin dhe fjalëkalimin' });
  }
  const [[user]] = await pool.execute('SELECT * FROM users WHERE username = ?', [username]);
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ error: 'Përdoruesi ose fjalëkalimi është gabim' });
  }
  const token = jwt.sign(
    { userId: user.id, role: user.role, staffId: user.staff_id, memberId: user.member_id },
    config.jwtSecret,
    { expiresIn: '8h' },
  );
  res.json({ token, role: user.role });
});

module.exports = router;
