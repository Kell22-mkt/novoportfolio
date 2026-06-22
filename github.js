const express = require('express');
const router = express.Router();

const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'seu_usuario';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';

// GET /api/github/repos
// Busca repositórios públicos diretamente da API do GitHub
router.get('/repos', async (req, res) => {
  try {
    const headers = {
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    };

    if (GITHUB_TOKEN) {
      headers['Authorization'] = `Bearer ${GITHUB_TOKEN}`;
    }

    const resposta = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=20&type=public`,
      { headers }
    );

    if (!resposta.ok) {
      throw new Error(`GitHub respondeu com status ${resposta.status}`);
    }

    const repos = await resposta.json();

    // Filtra e formata os dados relevantes
    const formatados = repos
      .filter(r => !r.fork) // remove forks
      .map(r => ({
        id: r.id,
        nome: r.name,
        descricao: r.description || 'Sem descrição',
        url: r.html_url,
        linguagem: r.language,
        estrelas: r.stargazers_count,
        forks: r.forks_count,
        atualizado: r.updated_at,
        topicos: r.topics || [],
      }));

    res.json({
      sucesso: true,
      usuario: GITHUB_USERNAME,
      total: formatados.length,
      dados: formatados,
    });
  } catch (erro) {
    console.error('Erro ao buscar repos do GitHub:', erro.message);
    res.status(500).json({
      sucesso: false,
      erro: 'Não foi possível buscar os repositórios do GitHub.',
    });
  }
});

// GET /api/github/perfil
router.get('/perfil', async (req, res) => {
  try {
    const headers = { 'Accept': 'application/vnd.github+json' };
    if (GITHUB_TOKEN) headers['Authorization'] = `Bearer ${GITHUB_TOKEN}`;

    const resposta = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}`,
      { headers }
    );

    if (!resposta.ok) throw new Error(`Status ${resposta.status}`);

    const perfil = await resposta.json();

    res.json({
      sucesso: true,
      dados: {
        login: perfil.login,
        nome: perfil.name,
        bio: perfil.bio,
        avatar: perfil.avatar_url,
        repositorios: perfil.public_repos,
        seguidores: perfil.followers,
        seguindo: perfil.following,
        url: perfil.html_url,
      },
    });
  } catch (erro) {
    res.status(500).json({ sucesso: false, erro: erro.message });
  }
});

module.exports = router;
