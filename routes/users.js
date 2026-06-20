const express = require('express');
const router = express.Router();

const db = require('../database');

// criar
router.post('/', (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name) {
      return res.status(400).json({
        error: 'O nome é obrigatório.'
      });
    }

    if (!email) {
      return res.status(400).json({
        error: 'O email é obrigatório.'
      });
    }

    const result = db.prepare(
      'INSERT INTO users (name, email) VALUES (?, ?)'
    ).run(name, email);

    res.status(201).json({
      message: 'Usuário criado com sucesso.',
      id: result.lastInsertRowid,
      name,
      email
    });

  } catch (err) {
    if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.status(409).json({
        error: 'Este email já está cadastrado.'
      });
    }

    res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
});

// listar usuários
router.get('/', (req, res) => {
  try {
    const users = db
      .prepare('SELECT * FROM users')
      .all();

    res.json({ users });

  } catch (err) {
    res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
});

// buscar usuário por id
router.get('/:id', (req, res) => {
  try {
    const user = db
      .prepare('SELECT * FROM users WHERE id = ?')
      .get(req.params.id);

    if (!user) {
      return res.status(404).json({
        error: 'Usuário não encontrado.'
      });
    }

    res.json({ user });

  } catch (err) {
    res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
});

// atualizar
router.put('/:id', (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name) {
      return res.status(400).json({
        error: 'O nome é obrigatório.'
      });
    }

    if (!email) {
      return res.status(400).json({
        error: 'O email é obrigatório.'
      });
    }

    const result = db.prepare(
      'UPDATE users SET name = ?, email = ? WHERE id = ?'
    ).run(name, email, req.params.id);

    if (result.changes === 0) {
      return res.status(404).json({
        error: 'Usuário não encontrado.'
      });
    }

    res.json({
      message: 'Usuário atualizado com sucesso.',
      updatedID: req.params.id
    });

  } catch (err) {
    if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.status(409).json({
        error: 'Este email já está cadastrado.'
      });
    }

    res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
});

// apagar
router.delete('/:id', (req, res) => {
  try {
    const result = db.prepare(
      'DELETE FROM users WHERE id = ?'
    ).run(req.params.id);

    if (result.changes === 0) {
      return res.status(404).json({
        error: 'Usuário não encontrado.'
      });
    }

    res.json({
      message: 'Usuário apagado com sucesso.',
      deletedID: req.params.id
    });

  } catch (err) {
    res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
});

module.exports = router;