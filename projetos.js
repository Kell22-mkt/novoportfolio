const express = require('express');
const router = express.Router();
const dados = require('../config/dados');

// GET /api/projetos
router.get('/', (req, res) => {
  const { destaque } = req.query;

  let projetos = dados.projetos;

  if (destaque === 'true') {
    projetos = projetos.filter(p => p.destaque);
  }

  res.json({
    sucesso: true,
    total: projetos.length,
    dados: projetos,
  });
});

// GET /api/projetos/:id
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const projeto = dados.projetos.find(p => p.id === id);

  if (!projeto) {
    return res.status(404).json({
      sucesso: false,
      erro: 'Projeto não encontrado.',
    });
  }

  res.json({ sucesso: true, dados: projeto });
});

module.exports = router;
