// ──────────────────────────────────────────────
// Edite este arquivo com suas informações reais!
// ──────────────────────────────────────────────

const dados = {
  sobre: {
    nome: 'Seu Nome',
    apelido: 'seunick',
    cargo: 'Back-end Developer',
    bio: 'Dev back-end apaixonada por APIs bem construídas, sistemas escaláveis e código limpo. Quando não estou no terminal, estou tomando café e estudando novas arquiteturas.',
    localizacao: 'Brasil 🇧🇷',
    disponivel: true,
    email: 'seu@email.com',
    github: 'https://github.com/seu_usuario',
    linkedin: 'https://linkedin.com/in/seu_usuario',
    habilidades: {
      linguagens: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
      frameworks: ['Node.js', 'Express', 'FastAPI', 'NestJS'],
      bancos: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
      devops: ['Docker', 'GitHub Actions', 'AWS', 'Linux'],
      ferramentas: ['Git', 'Postman', 'Swagger', 'Jest'],
    },
  },

  projetos: [
    {
      id: 1,
      nome: 'api-gerenciamento',
      descricao: 'API REST completa com autenticação JWT, rate limiting e documentação Swagger automática.',
      stack: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'Swagger'],
      github: 'https://github.com/seu_usuario/api-gerenciamento',
      demo: null,
      destaque: true,
    },
    {
      id: 2,
      nome: 'microservice-pagamentos',
      descricao: 'Microserviço de pagamentos com filas assíncronas, retry logic e monitoramento em tempo real.',
      stack: ['Python', 'FastAPI', 'RabbitMQ', 'Redis', 'Docker'],
      github: 'https://github.com/seu_usuario/microservice-pay',
      demo: null,
      destaque: true,
    },
    {
      id: 3,
      nome: 'data-pipeline-etl',
      descricao: 'Pipeline ETL containerizado com agendamento automático e monitoramento de saúde dos jobs.',
      stack: ['Python', 'Airflow', 'Docker', 'AWS S3', 'PostgreSQL'],
      github: 'https://github.com/seu_usuario/data-pipeline',
      demo: null,
      destaque: false,
    },
  ],

  experiencias: [
    {
      cargo: 'Back-end Developer',
      empresa: 'Empresa Incrível S.A.',
      inicio: '2023-01',
      fim: null,
      atual: true,
      descricao: 'Desenvolvimento de APIs de alta performance, arquitetura de microserviços e integração com serviços cloud.',
    },
    {
      cargo: 'Dev Junior',
      empresa: 'Startup XYZ',
      inicio: '2022-03',
      fim: '2022-12',
      atual: false,
      descricao: 'Construção de endpoints REST, otimização de queries SQL e implementação de testes automatizados.',
    },
  ],
};

module.exports = dados;
