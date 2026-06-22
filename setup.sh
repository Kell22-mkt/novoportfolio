#!/usr/bin/env bash
set -e

echo "Verificando npm..."
if ! command -v npm >/dev/null 2>&1; then
  echo "npm não encontrado. Instale Node.js e npm antes. Exemplo (Debian/Ubuntu): sudo apt install nodejs npm"
  exit 2
fi

echo "Instalando dependências..."
npm install

echo "Dependências instaladas com sucesso. Para iniciar em modo dev: npm run dev"
echo "Se quiser rodar o servidor sem nodemon: npm start"
