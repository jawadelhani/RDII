import db from '../db.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import express from 'express';

const router = express.Router();

// Register
router.post('/register', (req, res) => {
  const {email, password } = req.body;
  const hash = bcrypt.hashSync(password, 10);
  db.query('INSERT INTO users (email, password) VALUES (?, ?)', [email, hash], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'User registered' });
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.query('SELECT * FROM users WHERE email = ?', [email], (err, result) => {
    if (err || result.length === 0) return res.status(401).json({ error: 'Invalid credentials' });

    const user = result[0];
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' });
    res.json({ token });
  });
});

export default router;

