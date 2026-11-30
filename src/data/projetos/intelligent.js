// Intelligent Team: projeto final do processo seletivo 26.2 da IbmecJr, em parceria com a Visagio.
export default {
  slug: 'intelligent-team',
  status: 'live',
  live: 'https://jpedroferreira07.github.io/EmpresaB-Inovacoes-Produtos/',
  repo: 'https://github.com/jpedroferreira07/EmpresaB-Inovacoes-Produtos',
  image: 'work/intelligent-team.jpg',
  tags: ['React', 'Vite', 'React Router', 'Django', 'Django REST Framework', 'Git', 'GitHub'],
  video: { src: 'videos/intelligent-team.mp4', poster: 'work/intelligent-team-video.jpg' },
  pt: {
    title: 'Intelligent Team',
    area: 'Front-end + API · Empresa júnior',
    summary:
      'Protótipo de um copiloto de operações de campo: recomenda equipes habilitadas para cada ordem de serviço e apoia o técnico durante o serviço, com três perfis (gestor, técnico e administrador).',
    context:
      'Projeto final do Processo Seletivo 26.2 da IbmecJr, em parceria com a Visagio, feito em grupo e apresentado em 29/10/2026.',
    purpose:
      'Resolver a montagem manual de equipes de campo e a falta de apoio imediato ao técnico, que geram técnico sem a habilitação exigida pela ordem de serviço (atraso, retrabalho e multa), equipe maior ou mais distante do que o necessário, técnico parado sem ordem compatível, certificação que vence sem aviso e dúvida de procedimento em campo. O case era uma empresa fictícia de médio porte que presta serviços técnicos e manutenção industrial para o setor de óleo e gás.',
    highlights: [
      'Conexão do front-end em React com a API em Django e Django REST Framework: chamadas com token e volta automática ao login quando a sessão expira.',
      'Login com "Entrar como…" para gestor, técnico e administrador, com rotas protegidas por perfil usando React Router.',
      'Painel de operações com contadores, ordens de serviço, alertas e profissionais disponíveis, todos com dados da API.',
      'Painel administrativo com documentos, usuários, auditoria e envio de documento.',
      'Integração das três partes do front-end (gestor, técnico e administrador) em um só site, com o app do técnico funcionando também sem internet.',
      'Fluxo "a IA sugere, a pessoa decide": o gestor revisa a equipe recomendada e a aprovação chama a API. A leitura da ordem é simulada no protótipo.',
    ],
    how: [
      'Módulo 1, antes do serviço: o produto lê a ordem de serviço em texto livre e infere tipo de serviço, habilitações, tamanho da equipe e duração.',
      'Cruza com a base (certificações vigentes, disponibilidade, localização e histórico de serviços parecidos) e sugere a equipe com o motivo de cada escolha. O gestor aprova ou ajusta.',
      'Módulo 2, durante o serviço: o técnico pergunta em linguagem natural e o assistente responde só com base nos manuais, procedimentos e normas do cliente, citando o trecho e a fonte.',
      'No fim, o técnico registra a execução, e o registro volta para a base e melhora as estimativas do primeiro módulo.',
    ],
    tools: [
      { name: 'Front-end', items: 'React, Vite e React Router.' },
      { name: 'API', items: 'Django e Django REST Framework.' },
      { name: 'Versionamento', items: 'Git e GitHub.' },
    ],
    practices: [
      'Equipe de código de quatro integrantes, dentro de uma empresa júnior com sete áreas (Produtos e Inovações, Marketing, Vendas, Processos, Financeiro, Jurídico e Gestão de Pessoas) entregando uma solução integrada.',
      'Princípio do produto: a IA sugere, a pessoa decide. O modelo que lê a ordem e conversa não é retreinado, e o histórico alimenta só uma camada de previsão, sem usar informações sensíveis.',
      'Protótipo que mostra um serviço em cinco telas: painel do gestor, ordem entrando, equipe sugerida, visão do técnico e chat do técnico.',
      'Apresentação final em 29/10/2026.',
    ],
    role:
      'Fiquei com a conexão entre o front-end e a API, o painel administrativo e a integração das três partes do front-end (gestor, técnico e administrador).',
  },
  en: {
    title: 'Intelligent Team',
    area: 'Front-end + API · Junior company',
    summary:
      'A prototype of a field operations copilot: it recommends qualified teams for each service order and supports the technician during the job, with three profiles (manager, technician and administrator).',
    context:
      'Final project of the IbmecJr 26.2 selection process, in partnership with Visagio, built as a group and presented on Oct 29, 2026.',
    purpose:
      'To solve the manual assembly of field teams and the lack of immediate support for the technician, which lead to technicians without the qualification the service order requires (delays, rework and fines), teams bigger or farther away than needed, idle technicians with no matching order, certifications that expire without notice and procedure doubts in the field. The case was a fictional mid-sized company providing technical services and industrial maintenance for the oil and gas sector.',
    highlights: [
      'Connected the React front end to the Django and Django REST Framework API: token-based calls and an automatic return to login when the session expires.',
      'Login with "Sign in as…" for manager, technician and administrator, with routes protected by profile using React Router.',
      'Operations dashboard with counters, service orders, alerts and available professionals, all with data from the API.',
      'Admin panel with documents, users, audit log and document upload.',
      'Integration of the three parts of the front end (manager, technician and administrator) into one site, with the technician app also working offline.',
      'An "AI suggests, a person decides" flow: the manager reviews the recommended team and the approval calls the API. Reading the order is simulated in the prototype.',
    ],
    how: [
      'Module 1, before the job: the product reads the service order in free text and infers the type of service, qualifications, team size and duration.',
      'It cross-checks with the database (valid certifications, availability, location and history of similar jobs) and suggests the team with the reason for each choice. The manager approves or adjusts.',
      "Module 2, during the job: the technician asks in natural language and the assistant answers only from the client's manuals, procedures and standards, citing the passage and source.",
      'At the end, the technician records the execution, and the record goes back to the database and improves the estimates of the first module.',
    ],
    tools: [
      { name: 'Front end', items: 'React, Vite and React Router.' },
      { name: 'API', items: 'Django and Django REST Framework.' },
      { name: 'Version control', items: 'Git and GitHub.' },
    ],
    practices: [
      'A code team of four members, inside a junior company with seven areas (Products and Innovation, Marketing, Sales, Processes, Finance, Legal and People Management) delivering one integrated solution.',
      'Product principle: AI suggests, a person decides. The model that reads the order and chats is not retrained, and the history feeds only a prediction layer, without using sensitive information.',
      'A prototype that shows one job in five screens: manager dashboard, incoming order, suggested team, technician view and technician chat.',
      'Final presentation on Oct 29, 2026.',
    ],
    role:
      'I was in charge of connecting the front end to the API, the admin panel and integrating the three parts of the front end (manager, technician and administrator).',
  },
}
