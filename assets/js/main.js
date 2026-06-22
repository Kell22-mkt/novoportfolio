// Copiado de index.html — scripts principais do portfólio

// ─── URL da API (mude para a URL do deploy em produção) ───
const API_URL = 'http://localhost:3001';

// ─── Navegação ────────────────────────────────────────────
const titulos = {
  home:        '~/portfólio — bash',
  sobre:       '~/about.json — vim',
  projetos:    '~/projetos — ls',
  experiencia: '~/experience.log — cat',
  contato:     '~/contato — ping',
};

async function mostrarSec(nome, navEl) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('ativo'));
  if (navEl) navEl.classList.add('ativo');
  document.getElementById('barra-titulo').textContent = titulos[nome];

  const container = document.getElementById('content');
  try {
    const res = await fetch(`views/pages/${nome}.html`);
    if (res.ok) {
      container.innerHTML = await res.text();
    } else {
      const tpl = document.getElementById(`tpl-${nome}`);
      if (tpl) container.innerHTML = tpl.innerHTML;
      else container.innerHTML = `<div class="saida">// não foi possível carregar a página ${nome}.</div>`;
    }
  } catch (e) {
    // fallback: se o fetch falhar (ex.: abrindo via file://), usa templates embutidos
    const tpl = document.getElementById(`tpl-${nome}`);
    if (tpl) container.innerHTML = tpl.innerHTML;
    else container.innerHTML = `<div class="saida">// não foi possível carregar a página ${nome}.</div>`;
  }

  // Carrega dados da API quando necessário
  if (nome === 'projetos') carregarProjetos();
  if (nome === 'sobre') carregarSobre();
}

// ─── Carregar dados da API ────────────────────────────────
async function carregarSobre() {
  try {
    const r = await fetch(`${API_URL}/api/sobre`);
    if (!r.ok) return;
    const { dados } = await r.json();

    document.getElementById('sobre-nome').textContent = dados.nome;
    document.getElementById('sobre-cargo').textContent = dados.cargo;
    document.getElementById('sobre-bio').textContent = dados.bio;
    document.getElementById('hero-nome').textContent = dados.nome;

    // Monta tags de habilidades
    if (dados.habilidades) {
      const todas = [
        ...dados.habilidades.linguagens,
        ...dados.habilidades.frameworks,
        ...dados.habilidades.bancos,
        ...dados.habilidades.devops,
      ];
      const cores = ['tg','tb','tr','ty'];
      const container = document.getElementById('tags-habilidades');
      container.innerHTML = todas.map((h, i) =>
        `<span class="tag ${cores[i % 4]}">${h}</span>`
      ).join('');
    }
  } catch (e) {
    // API offline — dados padrão já estão no HTML
  }
}

async function carregarProjetos() {
  const grade = document.getElementById('grade-projetos');

  try {
    const r = await fetch(`${API_URL}/api/projetos`);
    if (!r.ok) return;
    const { dados } = await r.json();
    if (!dados || dados.length === 0) return;

    const emojis = { api: '📦', micro: '⚡', data: '🗄️', default: '🔧' };
    function emoji(nome) {
      if (nome.includes('api')) return emojis.api;
      if (nome.includes('micro') || nome.includes('pay')) return emojis.micro;
      if (nome.includes('data') || nome.includes('pipeline')) return emojis.data;
      return emojis.default;
    }

    grade.innerHTML = dados.map(p => `
      <div class="card-projeto" onclick="window.open('${p.github || '#'}','_blank')">
        <div class="proj-topo">
          <span class="proj-nome">${emoji(p.nome)} ${p.nome}</span>
          ${p.github ? `<a class="proj-link" href="${p.github}" target="_blank" onclick="event.stopPropagation()">→ github</a>` : ''}
        </div>
        <div class="proj-desc">${p.descricao}</div>
        <div class="proj-stack">${p.stack.map(s => `<span class="badge">${s}</span>`).join('')}</div>
      </div>
    `).join('') + `<div class="btn-add" onclick="alert('Adicione seus projetos em backend/src/config/dados.js!')">+ adicionar projeto</div>`;

  } catch (e) {
    // Mantém projetos padrão do HTML
  }
}

// ─── Formulário de contato ────────────────────────────────
async function enviarContato() {
  const btn = document.getElementById('btn-enviar');
  const status = document.getElementById('msg-status');

  const corpo = {
    nome: document.getElementById('c-nome').value.trim(),
    email: document.getElementById('c-email').value.trim(),
    assunto: document.getElementById('c-assunto').value.trim(),
    mensagem: document.getElementById('c-mensagem').value.trim(),
  };

  if (!corpo.nome || !corpo.email || !corpo.mensagem) {
    status.textContent = '⚠ preencha nome, email e mensagem.';
    status.className = 'msg-status err';
    return;
  }

  btn.textContent = 'enviando...';
  btn.disabled = true;
  status.textContent = '';

  try {
    const r = await fetch(`${API_URL}/api/contato`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo),
    });
    const json = await r.json();

    if (json.sucesso) {
      status.textContent = '✓ ' + json.mensagem;
      status.className = 'msg-status ok';
      document.getElementById('c-nome').value = '';
      document.getElementById('c-email').value = '';
      document.getElementById('c-assunto').value = '';
      document.getElementById('c-mensagem').value = '';
    } else {
      status.textContent = '✗ ' + json.erro;
      status.className = 'msg-status err';
    }
  } catch (e) {
    status.textContent = '✗ não foi possível conectar à API. Tente pelo e-mail diretamente.';
    status.className = 'msg-status err';
  } finally {
    btn.textContent = 'enviar mensagem';
    btn.disabled = false;
  }
}

// ─── Atalhos de teclado ───────────────────────────────────
const mapaNav = {
  '1': ['home','nav-home'],
  '2': ['sobre','nav-sobre'],
  '3': ['projetos','nav-projetos'],
  '4': ['experiencia','nav-experiencia'],
  '5': ['contato','nav-contato'],
};
document.addEventListener('keydown', e => {
  if (['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) return;
  if (mapaNav[e.key]) {
    const [sec, navId] = mapaNav[e.key];
    mostrarSec(sec, document.getElementById(navId));
  }
});

// Carrega a página inicial ao iniciar
// Inicialização: tema, listeners de navegação e carregar página inicial
function initTheme() {
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = stored ? stored === 'dark' : prefersDark;
  if (isDark) document.body.classList.add('dark');
  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    toggle.textContent = isDark ? '☀️' : '🌙';
    toggle.addEventListener('click', () => toggleTheme());
    toggle.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggleTheme(); }
    });
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle('dark');
  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    toggle.textContent = isDark ? '☀️' : '🌙';
  }
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function initNavListeners() {
  document.querySelectorAll('.nav-item').forEach(el => {
    el.tabIndex = 0;
    const id = el.id || '';
    const sec = id.replace('nav-','');
    el.addEventListener('click', () => mostrarSec(sec, el));
    el.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); mostrarSec(sec, el); }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavListeners();
  mostrarSec('home', document.getElementById('nav-home'));
});
