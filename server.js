const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'books.json');

app.use(cors());
app.use(bodyParser.json());

// Serve static frontend
app.use(express.static(path.join(__dirname, 'public')));

// Helper functions
function readBooks() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (e) {
    return [];
  }
}

function writeBooks(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// API endpoints
app.get('/api/books', (req, res) => {
  const books = readBooks();
  res.json(books);
});

app.post('/api/books', (req, res) => {
  const books = readBooks();
  const { title, author, year } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: 'title and author are required' });
  }
  const id = Date.now().toString();
  const book = { id, title, author, year: year || '' };
  books.push(book);
  writeBooks(books);
  res.status(201).json(book);
});

app.put('/api/books/:id', (req, res) => {
  const books = readBooks();
  const id = req.params.id;
  const idx = books.findIndex(b => b.id === id);
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  books[idx] = { ...books[idx], ...req.body };
  writeBooks(books);
  res.json(books[idx]);
});

app.delete('/api/books/:id', (req, res) => {
  let books = readBooks();
  const id = req.params.id;
  const before = books.length;
  books = books.filter(b => b.id !== id);
  if (books.length === before) return res.status(404).json({ error: 'not found' });
  writeBooks(books);
  res.json({ success: true });
});

// Fallback to index.html for SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Library app running on http://localhost:${PORT}`);
});
