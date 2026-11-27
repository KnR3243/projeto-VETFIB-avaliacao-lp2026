var express = require('express');
var router = express.Router();
var db = require('../config/db');

router.get('/', async function (req, res, next) {
  try {
    const [animais] = await db.query('SELECT * FROM animais ORDER BY id');
    res.render('index', { title: 'FIBVET - Clínica Veterinária', animais: animais });
  } catch (err) {
    next(err);
  }
});

router.get('/itens/novo', function (req, res) {
  res.render('cadastro', { title: 'Cadastrar animal - FIBVET' });
});

router.post('/itens', async function (req, res, next) {
  try {
    const { nome, especie, raca, idade, tutor, telefone } = req.body;
    await db.query(
      'INSERT INTO animais (nome, especie, raca, idade, tutor, telefone) VALUES (?, ?, ?, ?, ?, ?)',
      [nome, especie, raca, idade, tutor, telefone]
    );
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

router.get('/itens/:id/editar', async function (req, res, next) {
  try {
    const [animais] = await db.query('SELECT * FROM animais WHERE id = ?', [req.params.id]);
    if (animais.length === 0) {
      return next();
    }
    res.render('editar', { title: 'Editar animal - FIBVET', animal: animais[0] });
  } catch (err) {
    next(err);
  }
});

router.post('/itens/:id/editar', async function (req, res, next) {
  try {
    const { nome, especie, raca, idade, tutor, telefone } = req.body;
    await db.query(
      'UPDATE animais SET nome = ?, especie = ?, raca = ?, idade = ?, tutor = ?, telefone = ? WHERE id = ?',
      [nome, especie, raca, idade, tutor, telefone, req.params.id]
    );
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

router.post('/itens/:id/excluir', async function (req, res, next) {
  try {
    await db.query('DELETE FROM animais WHERE id = ?', [req.params.id]);
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

module.exports = router;