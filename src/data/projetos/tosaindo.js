// Tô saindo: projeto em grupo do hackathon Builders Day Rio (28/11/2026).
export default {
  slug: 'to-saindo',
  status: 'live',
  live: 'https://to-saindo.vercel.app',
  // endereço do aplicativo (versão de celular); gera o botão "Abrir aplicativo"
  app: 'https://to-saindo.vercel.app/celular',
  repo: 'https://github.com/jpedroferreira07/to-saindo',
  image: 'work/to-saindo.jpg',
  // o site e o aplicativo se alternam na imagem do projeto
  images: ['work/to-saindo.jpg', 'work/to-saindo-app.jpg'],
  tags: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Agentes de IA', 'Vercel'],
  screens: [
    { src: 'work/to-saindo.jpg', pt: 'Página inicial do site, com o letreiro de alertas (chuva forte)', en: 'Site home page, with the alerts ticker (heavy rain)' },
    { src: 'work/to-saindo-app.jpg', pt: 'Mapa 3D do Rio com as ocorrências e o feed ao vivo', en: '3D map of Rio with the incidents and the live feed' },
    { src: 'work/shots/tosaindo-5.jpg', pt: 'Como chegar: rota pelas ruas com as ocorrências do caminho', en: 'How to get there: a street route with the incidents on the way' },
    { src: 'work/shots/tosaindo-1.jpg', pt: 'Feed com as ocorrências, a fonte e o selo de confiança', en: 'Feed with the incidents, source and confidence badge' },
    { src: 'work/shots/tosaindo-4.jpg', pt: 'O aplicativo funcionando dentro do celular, direto no site', en: 'The app running inside the phone, right on the site' },
    { src: 'work/shots/tosaindo-3.jpg', pt: 'Versão de celular do aplicativo: mapa e rota traçada', en: 'Mobile version of the app: map and traced route' },
    { src: 'work/shots/tosaindo-2.jpg', pt: 'Aba Assistente, que responde sobre o feed', en: 'Assistant tab, which answers questions about the feed' },
  ],
  video: {
    src: 'https://cdn.jsdelivr.net/gh/jpedroferreira07/to-saindo@main/docs/video/to-saindo-demo.mp4',
    poster: 'https://cdn.jsdelivr.net/gh/jpedroferreira07/to-saindo@main/docs/video/capa.jpg',
    captions: 'https://cdn.jsdelivr.net/gh/jpedroferreira07/to-saindo@main/docs/video/to-saindo-demo.vtt',
  },
  pt: {
    title: 'Tô saindo',
    area: 'Site + Aplicativo · Hackathon',
    summary:
      'Mapa colaborativo do Rio de Janeiro que mostra o que está acontecendo em cada bairro e avisa a hora de sair de casa, com agentes de IA que conferem os reportes.',
    context:
      'Projeto em grupo (time 3 Builders) feito no hackathon Builders Day Rio, em 28/11/2026, na trilha aberta.',
    purpose:
      'Juntar num lugar só o que hoje está espalhado em vários apps e grupos de WhatsApp (tiroteio, assalto, chuva, trânsito, árvore caída), sempre com fonte, horário e nível de confiança, para a pessoa decidir se, quando e por onde sair de casa.',
    highlights: [
      'Mapa e Feed com as ocorrências ativas do Rio, filtro por tipo e por bairro e a opção "perto de mim".',
      'Cada ocorrência mostra fonte, horário e selo de confiança (Oficial, Confirmado, Não confirmado ou Exemplo) e expira sozinha depois de um tempo.',
      'Reportar: qualquer pessoa marca no mapa o que viu, e um agente de triagem classifica, reescreve sem dados pessoais e decide se publica ou recusa.',
      'Como chegar: rota de A até B pelas ruas, com as ocorrências a até 500 m do caminho.',
      'Seu trajeto de hoje: a pessoa cadastra rotas padrão e, antes do horário, um agente de rotas compara alternativas e manda uma notificação push com a hora de sair.',
      'Aba Assistente que responde perguntas usando só as ocorrências do feed, citando fonte e horário. O app é instalável no celular (PWA).',
    ],
    how: [
      'Coletores buscam chuva (Alerta Rio), tiroteios (Fogo Cruzado) e notícias (RSS) e gravam as ocorrências no Supabase.',
      'O app mostra tudo no mapa e no feed, e as ocorrências novas aparecem ao vivo, sem recarregar a página.',
      'Um worker roda três agentes de IA: triagem dos reportes, rotas com notificação push e assistente.',
      'Os números (hora de sair, duração) são calculados pelo sistema, e o servidor revisa o texto do agente antes de salvar.',
    ],
    tools: [
      { name: 'App web', items: 'TypeScript, Next.js 16 (App Router), React 19, GSAP e PWA instalável.' },
      { name: 'Mapa e rotas', items: 'MapLibre GL, OpenFreeMap, OpenRouteService, Nominatim e ViaCEP.' },
      { name: 'Dados e tempo real', items: 'Supabase (Postgres, Auth, Realtime e RLS), Web Push com VAPID e zod.' },
      {
        name: 'Agentes de IA',
        items: 'Claude Haiku 5.5, SDK do pi (@earendil-works/pi-coding-agent) e ferramentas próprias, sem acesso a arquivos nem a terminal.',
      },
      { name: 'Fontes de dados', items: 'Alerta Rio, Fogo Cruzado, RSS de notícias e Data.Rio.' },
      { name: 'Testes e vídeo', items: 'Vitest, ESLint e Remotion (vídeo da demonstração).' },
    ],
    practices: [
      'Hackathon de um dia: cada integrante trabalhou com um assistente de código na sua parte (dados e coletores, agentes e rotas, e front-end), com planos escritos como especificação (contratos de rota, tabelas, regras de texto e testes mínimos).',
      'Ideia, pesquisa das fontes de dados, direção visual e escolha dos sons foram preparadas antes do evento, sem código. Todo o código, os prompts e as migrações do banco foram feitos no dia 28/11.',
      'Segurança: RLS em todas as tabelas, chaves só no servidor, entradas validadas com zod, limite de reportes por aparelho e proteção contra injeção de prompt nos textos de terceiros.',
      'Privacidade: a triagem reescreve os reportes sem dados pessoais, e a conta pode ser apagada junto com rotas e inscrições.',
      'Plano B por regra: se o agente falhar, o worker escolhe a rota mais rápida que evita ocorrências graves e o aviso sai do mesmo jeito.',
      'Lint, checagem de tipos, testes e build antes de cada commit.',
    ],
    role:
      'Time de 3 (3 Builders): fiquei com o front-end do site e ajudei no front-end do aplicativo, que ficou principalmente com um colega. Também ajudei nos dados e coletores e nos agentes e rotas, parte que ficou em sua maior parte com o outro colega, e fui eu quem publicou o projeto na Vercel.',
    challenges:
      'O mais difícil foi dar confiança a um agente de IA: em um teste, o modelo errou a conta da hora de saída. A solução foi o sistema calcular os números e o servidor recusar qualquer resumo que cite uma hora diferente da calculada, deixando ao agente só o texto e a escolha entre rotas.',
  },
  en: {
    title: 'Tô saindo (I am heading out)',
    area: 'Website + App · Hackathon',
    summary:
      'A collaborative map of Rio de Janeiro that shows what is happening in each neighborhood and tells you when to leave home, with AI agents that check the reports.',
    context:
      'A group project (team 3 Builders) built at the Builders Day Rio hackathon on Nov 28, 2026, in the open track.',
    purpose:
      'To bring together in one place what is now scattered across several apps and WhatsApp groups (shootings, robberies, rain, traffic, fallen trees), always with source, time and confidence level, so people can decide if, when and which way to leave home.',
    highlights: [
      'Map and Feed with the active incidents in Rio, filters by type and neighborhood and a "near me" option.',
      'Every incident shows its source, time and confidence badge (Official, Confirmed, Unconfirmed or Example) and expires on its own after a while.',
      'Report: anyone can mark on the map what they saw, and a triage agent classifies it, rewrites it without personal data and decides whether to publish or refuse.',
      'How to get there: a street route from A to B, with the incidents within 500 m of the path.',
      'Your trip today: people save default routes and, before the time, a route agent compares alternatives and sends a push notification with when to leave.',
      'An Assistant tab that answers questions using only the incidents in the feed, citing source and time. The app can be installed on the phone (PWA).',
    ],
    how: [
      'Collectors fetch rain (Alerta Rio), shootings (Fogo Cruzado) and news (RSS) and save the incidents in Supabase.',
      'The app shows everything on the map and in the feed, and new incidents appear live, without reloading the page.',
      'A worker runs three AI agents: report triage, routes with push notifications and the assistant.',
      'The numbers (departure time, duration) are calculated by the system, and the server reviews the agent text before saving it.',
    ],
    tools: [
      { name: 'Web app', items: 'TypeScript, Next.js 16 (App Router), React 19, GSAP and an installable PWA.' },
      { name: 'Map and routes', items: 'MapLibre GL, OpenFreeMap, OpenRouteService, Nominatim and ViaCEP.' },
      { name: 'Data and real time', items: 'Supabase (Postgres, Auth, Realtime and RLS), Web Push with VAPID and zod.' },
      {
        name: 'AI agents',
        items: 'Claude Haiku 5.5, the pi SDK (@earendil-works/pi-coding-agent) and custom tools, with no access to files or a terminal.',
      },
      { name: 'Data sources', items: 'Alerta Rio, Fogo Cruzado, news RSS feeds and Data.Rio.' },
      { name: 'Tests and video', items: 'Vitest, ESLint and Remotion (demo video).' },
    ],
    practices: [
      'A one-day hackathon: each member worked with a coding assistant on their part (data and collectors, agents and routes, and front end), with plans written as specifications (route contracts, tables, text rules and minimum tests).',
      'The idea, research on data sources, visual direction and choice of sounds were prepared before the event, without code. All the code, prompts and database migrations were written on Nov 28.',
      'Security: RLS on every table, keys only on the server, inputs validated with zod, a limit of reports per device and protection against prompt injection in third-party text.',
      'Privacy: triage rewrites reports without personal data, and an account can be deleted together with its routes and subscriptions.',
      'Rule-based plan B: if the agent fails, the worker picks the fastest route that avoids serious incidents and the notice goes out anyway.',
      'Lint, type checking, tests and build before every commit.',
    ],
    role:
      'Team of 3 (3 Builders): I was in charge of the site front end and helped with the app front end, which was mainly handled by a teammate. I also helped with data and collectors and with agents and routes, which were mostly handled by the other teammate, and I was the one who deployed the project on Vercel.',
    challenges:
      'The hardest part was giving an AI agent trustworthy behavior: in a test, the model got the departure time wrong. The fix was to have the system calculate the numbers and the server reject any summary that cites a different time than the calculated one, leaving the agent only the text and the choice between routes.',
  },
}
