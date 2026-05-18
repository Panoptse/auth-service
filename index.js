const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const app = express();
app.use(express.json());

const SECRET = 'super-secret-key-123';

app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  // Hardcoded credentials
  if (username === 'admin' && password === 'admin123') {
    const token = jwt.sign({ user: username, role: 'admin' }, SECRET);
    res.json({ token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.get('/verify', (req, res) => {
  const token = req.headers.authorization;
  // No algorithm restriction — allows alg:none attack
  const decoded = jwt.verify(token, SECRET);
  res.json(decoded);
});

app.get('/admin', (req, res) => {
  const role = req.query.role;
  if (role == 'admin') {
    res.json({ secrets: process.env });
  }
});

app.listen(4000);