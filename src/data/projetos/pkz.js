// Playmakerz PKZ & One to One: projeto em grupo da disciplina Projeto Front-end (Ibmec, 2026.2).
// Um cliente real (PKZ Lab e Studio One To One), três etapas: documentação e protótipo,
// site em HTML/CSS/JS puro e site em React.
export default {
  slug: 'pkz-one-to-one',
  status: 'live',
  live: 'https://pfe-2026-2-grupo-1-react-sigma.vercel.app/',
  repo: 'https://github.com/jpedroferreira07/PFE-2026-2-Grupo-1-react',
  // site da versão Vanilla (GitHub Pages do grupo)
  links: [
    {
      url: 'https://enzotrotto-ibmec.github.io/PFE-2026-2-Grupo-1-vanila/',
      pt: 'Abrir versão Vanilla',
      en: 'Open Vanilla version',
    },
  ],
  // botão "Código": lista com os três repositórios
  repos: [
    { url: 'https://github.com/jpedroferreira07/PFE-2026-2-Grupo-1-react', pt: 'Repositório React', en: 'React repository' },
    { url: 'https://github.com/jpedroferreira07/PFE-2026-2-Grupo-1-vanila', pt: 'Repositório Vanilla', en: 'Vanilla repository' },
    { url: 'https://github.com/jpedroferreira07/PFE-2026-2-AP1-Grupo1-terca', pt: 'Repositório da documentação', en: 'Documentation repository' },
  ],
  image: 'work/pkz-lab-one-to-one.jpg',
  tags: ['React', 'Vite', 'React Router', 'GSAP', 'HTML', 'CSS', 'JavaScript', 'Scrum', 'Vercel'],
  screens: [
    { src: 'work/pkz-lab-one-to-one.jpg', pt: 'Página inicial do ecossistema: PKZ, One To One e Fisioterapia', en: 'Ecosystem home page: PKZ, One To One and Physiotherapy' },
    { src: 'work/shots/pkz-1.jpg', pt: 'Página da PKZ Lab', en: 'PKZ Lab page' },
    { src: 'work/shots/pkz-2.jpg', pt: 'Página do Studio One To One', en: 'Studio One To One page' },
    { src: 'work/shots/pkz-3.jpg', pt: 'Agendamento da aula experimental: escolha do dia e do horário', en: 'Trial class booking: choosing the day and time' },
    { src: 'work/shots/pkz-4.jpg', pt: 'Página da Fisioterapia', en: 'Physiotherapy page' },
    { src: 'work/shots/pkz-5.jpg', pt: 'Versão de celular da PKZ Lab', en: 'PKZ Lab on mobile' },
    { src: 'work/shots/pkz-6.jpg', pt: 'Versão de celular do One To One', en: 'One To One on mobile' },
  ],
  pt: {
    title: 'Playmakerz PKZ & One to One',
    area: 'Front-end · Faculdade',
    summary:
      'Site institucional para a PKZ Lab (Playmakerz) e o Studio One To One, duas marcas de treino da Barra da Tijuca: portal de entrada, uma página para cada marca e agendamento de aula experimental pelo WhatsApp.',
    context:
      'Projeto da disciplina Projeto Front-end (Ibmec, 2026.2), feito pela Equipe 1 (sete integrantes) para um cliente real. O trabalho teve três etapas: planejamento e protótipo, site em HTML, CSS e JavaScript puro e a mesma solução refeita em React.',
    purpose:
      'As duas marcas dependiam de indicações e de um funil informal (Instagram, página de links e atendimento manual no WhatsApp), sem canal digital próprio. O site apresenta serviços, metodologia e diferenciais de cada marca de forma autônoma e leva o visitante a marcar uma aula experimental.',
    highlights: [
      'Portal de entrada comum com uma página para cada marca (PKZ Lab, Studio One To One) e uma terceira para a Fisioterapia, cada uma com a sua identidade visual.',
      'Agendamento de aula experimental: escolha de dia e horário, formulário com validação (nome, telefone, CPF) e envio do pedido pelo WhatsApp da marca.',
      'Mobile first, com menu hambúrguer no celular e menu completo no desktop.',
      'Versão em React como SPA: componentes reutilizados entre as marcas com props, estado com useState e navegação com React Router.',
      'Animações presas à rolagem (GSAP e ScrollTrigger), rolagem suave, transição entre páginas e fundo em WebGL no topo.',
      'Duas versões publicadas do React: com e sem o agendamento.',
    ],
    how: [
      'Etapa 1: levantamento com o cliente em duas reuniões, brainstorm, mapa mental, 5W2H, documento de visão, árvore hierárquica de tarefas e protótipo das telas.',
      'Etapa 2: o protótipo virou um site em HTML, CSS e JavaScript puro, com o sistema de agendamento do professor integrado e publicado no GitHub Pages.',
      'Etapa 3: o site foi refeito em React. Cada bloco da versão Vanilla virou um componente, e os dados de cada marca ficam em um só arquivo e descem por props.',
      'No agendamento, o site monta a mensagem pronta e abre o WhatsApp; a equipe da marca confirma o horário na conversa.',
    ],
    tools: [
      { name: 'Front-end', items: 'React 19, Vite e React Router (versão React); HTML, CSS e JavaScript puro (versão Vanilla).' },
      { name: 'Animação', items: 'GSAP com ScrollTrigger, Lenis e um shader WebGL.' },
      { name: 'Gestão', items: 'Scrum, com sprints semanais, atas de reunião e Product Backlog.' },
      { name: 'Publicação', items: 'Vercel (React) e GitHub Pages (Vanilla), com Git e GitHub.' },
    ],
    practices: [
      'Scrum aplicado de verdade: sprints de uma semana, dailies no Discord, Product Backlog priorizado e retrospectiva a cada sprint.',
      'Documentação do processo versionada no repositório: reuniões com o cliente, 5W2H, documento de visão, AHT, protótipo e atas.',
      'Código organizado por componentes e páginas, com testes da validação do agendamento e dos dados de SEO de cada rota.',
    ],
    role:
      'Ajudei a desenvolver as duas versões do site, a Vanilla e a React. Fora Scrum, mapeamento e README, os commits de código foram divididos entre os integrantes do grupo, ao terminar todo o projeto. Na documentação, fiz a transcrição e o levantamento das demandas das duas reuniões com o cliente, o 5W2H da PKZ e do One To One, o brainstorm e a documentação do agendamento.',
    challenges:
      'O maior desafio foi refazer o site em React cumprindo as regras da disciplina (um único index.html, navegação com Link, estado com useState) sem perder o visual da versão Vanilla. Outro foi manter duas marcas com identidades diferentes no mesmo código: as folhas de estilo usam os mesmos nomes de classe, então cada página aplica o seu CSS só enquanto está na tela.',
  },
  en: {
    title: 'Playmakerz PKZ & One to One',
    area: 'Front end · College',
    summary:
      'A corporate website for PKZ Lab (Playmakerz) and Studio One To One, two training brands in Barra da Tijuca: a landing portal, one page per brand and trial class booking through WhatsApp.',
    context:
      'Project for the Front-end Project course (Ibmec, 2026.2), built by Team 1 (seven members) for a real client. The work had three stages: planning and prototype, a site in plain HTML, CSS and JavaScript and the same solution rebuilt in React.',
    purpose:
      'Both brands relied on referrals and an informal funnel (Instagram, a links page and manual WhatsApp support), with no digital channel of their own. The site presents the services, method and differentials of each brand on its own and leads the visitor to book a trial class.',
    highlights: [
      'A shared entry portal with one page per brand (PKZ Lab, Studio One To One) and a third one for Physiotherapy, each with its own visual identity.',
      "Trial class booking: choose a day and time, fill in a validated form (name, phone, CPF) and send the request through the brand's WhatsApp.",
      'Mobile first, with a hamburger menu on phones and a full menu on desktop.',
      'React version as an SPA: components shared across brands through props, state with useState and navigation with React Router.',
      'Scroll-driven animations (GSAP and ScrollTrigger), smooth scrolling, page transitions and a WebGL background in the hero.',
      'Two published React versions: with and without booking.',
    ],
    how: [
      'Stage 1: discovery with the client in two meetings, brainstorm, mind map, 5W2H, vision document, hierarchical task analysis and a screen prototype.',
      'Stage 2: the prototype became a site in plain HTML, CSS and JavaScript, with the instructor\'s booking system integrated and published on GitHub Pages.',
      'Stage 3: the site was rebuilt in React. Each block of the Vanilla version became a component, and the data of each brand lives in a single file and flows down through props.',
      'For booking, the site builds a ready-made message and opens WhatsApp; the brand team confirms the time in the chat.',
    ],
    tools: [
      { name: 'Front end', items: 'React 19, Vite and React Router (React version); plain HTML, CSS and JavaScript (Vanilla version).' },
      { name: 'Animation', items: 'GSAP with ScrollTrigger, Lenis and a WebGL shader.' },
      { name: 'Management', items: 'Scrum, with weekly sprints, meeting notes and a Product Backlog.' },
      { name: 'Publishing', items: 'Vercel (React) and GitHub Pages (Vanilla), with Git and GitHub.' },
    ],
    practices: [
      'Scrum applied for real: one-week sprints, dailies on Discord, a prioritized Product Backlog and a retrospective every sprint.',
      'Process documentation versioned in the repository: client meetings, 5W2H, vision document, HTA, prototype and meeting notes.',
      'Code organized by components and pages, with tests for the booking validation and for the SEO data of each route.',
    ],
    role:
      'I helped develop both versions of the site, the Vanilla one and the React one. Apart from Scrum, mapping and the README, the code commits were split among the group members when the whole project was finished. In the documentation, I wrote the transcripts and the list of demands from both client meetings, the 5W2H for PKZ and One To One, the brainstorm and the booking documentation.',
    challenges:
      'The main challenge was rebuilding the site in React within the course rules (a single index.html, navigation with Link, state with useState) without losing the look of the Vanilla version. Another was keeping two brands with different identities in the same code: the stylesheets use the same class names, so each page applies its own CSS only while it is on screen.',
  },
}
