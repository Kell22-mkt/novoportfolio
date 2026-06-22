const express = require('express');
const router = express.Router();
const dados = require('../config/dados');

// GET /api/sobre
router.get('/', (req, res) => {
  res.json({
    sucesso: true,
    dados: dados.sobre,
  });
});

// GET /api/sobre/habilidades
router.get('/habilidades', (req, res) => {
  res.json({
    sucesso: true,
    dados: dados.sobre.habilidades,
  });
});

// GET /api/sobre/experiencias
router.get('/experiencias', (req, res) => {
  res.json({
    sucesso: true,
    dados: dados.experiencias,
  });
});

module.exports = router;
