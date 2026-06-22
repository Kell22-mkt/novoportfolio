const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');

const projetosRoutes = require('./routes/projetos');
const contatoRoutes = require('./routes/contato');
const githubRoutes = require('./routes/github');
const sobreRoutes = require('./routes/sobre');

const app = express();

// ─── Segurança ───────────────────────────────────────────────
app.use(helmet());

app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Rate limiting global
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100,
  message: { erro: 'Muitas requisições. Tente novamente em 15 minutos.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Rate limiting mais restrito para o formulário de contato
const contatoLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hora
  max: 5,
  message: { erro: 'Limite de mensagens atingido. Tente novamente em 1 hora.' },
});

// ─── Parse ────────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// Servir arquivos estáticos (frontend)
app.use(express.static(path.join(__dirname)));

// ─── Rotas ────────────────────────────────────────────────────
app.get('/', (req, res) => {
  const indexFile = path.join(__dirname, 'index.html');
  if (req.accepts('html')) return res.sendFile(indexFile);

  res.json({
    mensagem: '✨ API do Portfólio — tudo funcionando!',
    versao: '1.0.0',
    rotas: [
      'GET  /api/sobre',
      'GET  /api/projetos',
      'GET  /api/projetos/:id',
      'GET  /api/github/repos',
      'POST /api/contato',
    ],
  });
});

app.use('/api/sobre', sobreRoutes);
app.use('/api/projetos', projetosRoutes);
app.use('/api/github', githubRoutes);
app.use('/api/contato', contatoLimiter, contatoRoutes);

// ─── 404 ──────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' });
});

// ─── Erro global ─────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Erro interno:', err.message);
  res.status(500).json({ erro: 'Erro interno do servidor.' });
});

module.exports = app;
