# Portfólio (Frontend + API)

Este repositório contém o frontend (single-page) em `index.html` e uma API em `server.js`/`app.js`.

## Como rodar localmente

1. Instale Node.js e npm (LTS recomendado).

Debian/Ubuntu:
```bash
sudo apt update
sudo apt install nodejs npm
```

2. Instale dependências e rode o servidor:

```bash
npm install
npm run dev
```

O servidor serve o frontend em `http://localhost:3001`.

## Estrutura relevante

- `index.html` — frontend (carrega páginas de `views/pages/` dinamicamente)
- `assets/` — CSS e JS estáticos (`assets/css/style.css`, `assets/js/main.js`)
- `views/pages/` — fragmentos HTML para cada seção (`home`, `sobre`, `projetos`, `experiencia`, `contato`)
- `server.js`, `app.js` — API/servidor Express

## Se algo não funcionar

1. Rode `npm install` e compartilhe a saída do terminal aqui.
2. Se `npm` não estiver disponível, instale-o primeiro (comandos acima).

Se quiser, eu adiciono um `setup.sh` para automatizar a checagem e instalação.
