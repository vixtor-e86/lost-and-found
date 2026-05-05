const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Auth
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare('SELECT id, username, name, role, initials FROM users WHERE username = ? AND password = ?').get(username, password);
  
  if (user) {
    res.json(user);
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Items
app.get('/api/items', (req, res) => {
  const items = db.prepare('SELECT * FROM items ORDER BY date DESC').all();
  res.json(items);
});

app.post('/api/items', (req, res) => {
  const { name, image, status, category, location, description, reportedBy } = req.body;
  const refNumber = `LF-2026-${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`;
  const date = new Date().toISOString().split('T')[0];

  const info = db.prepare('INSERT INTO items (name, image, status, category, location, date, description, reportedBy, refNumber) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .run(name, image || '/images/waterbottle.jpg', status, category, location, date, description, reportedBy, refNumber);
  
  const newItem = db.prepare('SELECT * FROM items WHERE id = ?').get(info.lastInsertRowid);
  res.json(newItem);
});

// Claims
app.get('/api/claims', (req, res) => {
  const claims = db.prepare(`
    SELECT c.*, i.name as itemName, u.name as userName 
    FROM claims c 
    JOIN items i ON c.itemId = i.id 
    JOIN users u ON c.userId = u.id
  `).all();
  res.json(claims);
});

app.post('/api/claims', (req, res) => {
  const { itemId, userId, verificationDetails } = req.body;
  const submittedAt = new Date().toISOString();
  
  const info = db.prepare('INSERT INTO claims (itemId, userId, verificationDetails, status, submittedAt) VALUES (?, ?, ?, ?, ?)')
    .run(itemId, userId, verificationDetails, 'Pending', submittedAt);
  
  db.prepare('UPDATE items SET status = ? WHERE id = ?').run('Claimed', itemId);
  
  const newClaim = db.prepare('SELECT * FROM claims WHERE id = ?').get(info.lastInsertRowid);
  res.json(newClaim);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
