const express = require('express');
const router = express.Router();

const db = require('../database');

// criar
router.post('/', (req, res) => {
  try {
    const { name, email } = req.body;

    const stmt = db.prepare(
      'INSERT INTO users (name, email) VALUES (?, ?)'
    );

    const result = stmt.run(name, email);

    res.json({
      id: result.lastInsertRowid,
      name,
      email
    });

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
});

// usuários
router.get('/', (req, res) => {
  try {
    const users = db
      .prepare('SELECT * FROM users')
      .all();

    res.json({ users });

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
});

// único usuário
router.get('/:id', (req, res) => {
  try {
    const user = db
      .prepare('SELECT * FROM users WHERE id = ?')
      .get(req.params.id);

    res.json({ user });

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
});

// atualizar
router.put('/:id', (req, res) => {
  try {
    const { name, email } = req.body;

    db.prepare(
      'UPDATE users SET name = ?, email = ? WHERE id = ?'
    ).run(name, email, req.params.id);

    res.json({
      updatedID: req.params.id
    });

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
});

// apagar
router.delete('/:id', (req, res) => {
  try {
    db.prepare(
      'DELETE FROM users WHERE id = ?'
    ).run(req.params.id);

    res.json({
      deletedID: req.params.id
    });

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
});

module.exports = router;