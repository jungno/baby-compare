require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json());

app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 AS ok');
    res.json({ status: 'ok', db: rows[0]?.ok === 1 });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

app.get('/api/todos', async (req, res) => {
  const [rows] = await pool.query('SELECT id, title, done FROM todos ORDER BY id DESC');
  res.json(rows);
});

app.post('/api/todos', async (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ message: 'title is required' });
  }

  const [result] = await pool.query('INSERT INTO todos (title) VALUES (?)', [title.trim()]);
  const [rows] = await pool.query('SELECT id, title, done FROM todos WHERE id = ?', [result.insertId]);
  res.status(201).json(rows[0]);
});

app.patch('/api/todos/:id/toggle', async (req, res) => {
  const id = Number(req.params.id);
  await pool.query('UPDATE todos SET done = NOT done WHERE id = ?', [id]);
  const [rows] = await pool.query('SELECT id, title, done FROM todos WHERE id = ?', [id]);
  if (!rows.length) return res.status(404).json({ message: 'Not found' });
  res.json(rows[0]);
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
