// Mundo dos Pokémons: projeto pessoal que começou na AP2 de Desenvolvimento Web.
export default {
  slug: 'mundo-dos-pokemons',
  status: 'live',
  live: 'https://jpedroferreira07.github.io/mundo-dos-pokemons/',
  repo: 'https://github.com/jpedroferreira07/mundo-dos-pokemons',
  image: 'work/mundo-dos-pokemons.jpg',
  tags: ['HTML5', 'CSS3', 'JavaScript', 'PokeAPI', 'GSAP', 'Web Audio'],
  screens: [
    { src: 'work/shots/pokemons-1.jpg', pt: 'Página inicial', en: 'Home page' },
    { src: 'work/shots/pokemons-2.jpg', pt: 'Galeria com busca, filtros por tipo e geração e ordenação', en: 'Gallery with search, filters by type and generation and sorting' },
    { src: 'work/shots/pokemons-3.jpg', pt: 'Detalhes do Pokémon em uma janela: status, habilidades e evolução', en: 'Pokémon details in a dialog: stats, abilities and evolution' },
    { src: 'work/shots/pokemons-4.jpg', pt: 'Arena de batalha: escolha do seu Pokémon e do adversário', en: 'Battle arena: choosing your Pokémon and the opponent' },
    { src: 'work/shots/pokemons-5.jpg', pt: 'Batalha por turnos, com golpes reais, barras de HP e registro da luta', en: 'Turn-based battle, with real moves, HP bars and the fight log' },
    { src: 'work/shots/pokemons-6.jpg', pt: 'Fim da batalha, com a tela de vitória', en: 'End of the battle, with the victory screen' },
  ],
  pt: {
    title: 'Mundo dos Pokémons',
    area: 'Site · Pessoal',
    summary:
      'Site com todos os Pokémons, feito sobre a PokeAPI: galeria com busca e filtros, ficha de cada Pokémon, arena de batalha por turnos e favoritos.',
    context:
      'Nasceu como trabalho da AP2 de Desenvolvimento Web no Ibmec e foi evoluído depois: filtros, detalhes, comparação, animações e um pipeline de qualidade.',
    purpose:
      'Explorar uma API pública de verdade com HTML, CSS e JavaScript puros: buscar, validar e apresentar os dados de todos os Pokémons, comparar e até batalhar, sempre com cuidado com acessibilidade e segurança.',
    highlights: [
      'Galeria com mais de 1.300 Pokémons, busca com debounce, filtro por vários tipos, filtro por geração e ordenação (número, nome, HP, peso, altura e total de status). O estado fica na URL, e dá para compartilhar uma busca por link.',
      'Detalhes em uma janela (dialog): status em barras, habilidades, cadeia de evolução, arte shiny e o grito do Pokémon.',
      'Comparação de dois Pokémons lado a lado.',
      'Arena de batalha por turnos no nível 50, em três dificuldades, com 4 golpes reais da PokeAPI por Pokémon, tabela de tipos, bônus do mesmo tipo, acertos críticos, precisão e velocidade (o mais veloz ataca primeiro, como nos jogos).',
      'Efeitos de batalha com visual de estádio e golpes com efeito próprio para cada tipo (fogo, água, raio, folhas, gelo e outros).',
      'Favoritos salvos no navegador e sincronizados entre abas.',
      'Música e efeitos sonoros gerados no navegador com Web Audio, sem arquivos de áudio.',
      'Animações com GSAP e Lenis (rolagem suave, WebGL no título, cards com inclinação 3D e cards holográficos para os raros), com botão para pausar tudo e respeito a prefers-reduced-motion.',
    ],
    how: [
      'O site busca os dados na PokeAPI e valida tudo antes de usar, tanto o que vem da API quanto o que está salvo no navegador.',
      'A galeria aplica busca, filtros e ordenação, e guarda o estado na URL para o link poder ser compartilhado.',
      'Ao abrir um Pokémon, a janela de detalhes mostra status, habilidades, evolução, arte shiny e o grito. Dá para comparar com outro.',
      'Na arena, o jogador escolhe o seu Pokémon e o adversário (ou sorteia) e a batalha segue por turnos, com a velocidade decidindo quem ataca primeiro.',
    ],
    tools: [
      { name: 'Linguagens', items: 'HTML5, CSS3 e JavaScript puro (módulos ES, Web Animations API, Web Audio e WebGL), com SVG inline.' },
      { name: 'Bibliotecas', items: 'GSAP e Lenis, copiadas e minificadas para o próprio site, sem CDN de terceiros.' },
      { name: 'Dados', items: 'PokeAPI.' },
      { name: 'Qualidade', items: 'html-validate, Stylelint, ESLint, testes unitários com node:test, pa11y e Lighthouse.' },
      { name: 'Publicação', items: 'GitHub Actions (CI) e GitHub Pages.' },
    ],
    practices: [
      'Pipeline de qualidade com lint de HTML, CSS e JavaScript, testes unitários, verificação de links, SEO, sitemap e imports, acessibilidade WCAG 2 AA e Lighthouse, rodando no GitHub Actions.',
      'Segurança: CSP por meta, nenhum dado externo entra por innerHTML (tudo é criado pelo DOM com textContent), dados da API e do localStorage validados, imagens só de origens permitidas e parâmetros da URL só de listas permitidas.',
      'Acessibilidade: aria-current, avisos em região live, botões com aria-pressed, foco gerenciado em diálogos, alvos de toque de 44 px e contraste AA.',
      'SEO: canonical, Open Graph, Twitter Cards, JSON-LD, robots.txt, sitemap.xml e página 404.',
    ],
    role:
      'Projeto pessoal, desenvolvido por mim do começo ao fim, com apoio do Claude no código e na revisão. Comecei no trabalho da AP2 de Desenvolvimento Web e depois evoluí o site por conta própria.',
    challenges:
      'Fazer uma batalha por turnos fiel às regras dos jogos (nível 50, tipos, bônus do mesmo tipo, críticos, precisão e velocidade) usando só os dados da PokeAPI, e ao mesmo tempo manter muitas animações (WebGL, GSAP e Lenis) sem prejudicar a acessibilidade, com opção de pausar tudo e respeito à preferência de reduzir movimento.',
    nextSteps: [
      'Criar um modo online na arena de batalha do site, para jogar contra amigos em outros dispositivos.',
    ],
  },
  en: {
    title: 'Mundo dos Pokémons',
    area: 'Website · Personal',
    summary:
      'A site with every Pokémon, built on the PokeAPI: a gallery with search and filters, a profile for each Pokémon, a turn-based battle arena and favorites.',
    context:
      'It started as the AP2 assignment for Web Development at Ibmec and was expanded afterwards: filters, details, comparison, animations and a quality pipeline.',
    purpose:
      'To explore a real public API with plain HTML, CSS and JavaScript: fetch, validate and present the data of every Pokémon, compare them and even battle, always with care for accessibility and security.',
    highlights: [
      'Gallery with more than 1,300 Pokémon, debounced search, filters by several types, filter by generation and sorting (number, name, HP, weight, height and total stats). The state is kept in the URL, so a search can be shared by link.',
      'Details in a dialog: stats as bars, abilities, evolution chain, shiny art and the Pokémon cry.',
      'Side-by-side comparison of two Pokémon.',
      'Turn-based battle arena at level 50, in three difficulties, with 4 real moves from the PokeAPI per Pokémon, the type chart, same-type bonus, critical hits, accuracy and speed (the faster one attacks first, as in the games).',
      'Stadium-style battle effects and moves with their own effect for each type (fire, water, lightning, leaves, ice and others).',
      'Favorites saved in the browser and synced across tabs.',
      'Music and sound effects generated in the browser with Web Audio, with no audio files.',
      'Animations with GSAP and Lenis (smooth scrolling, WebGL on the title, 3D tilting cards and holographic cards for the rare ones), with a button to pause everything and support for prefers-reduced-motion.',
    ],
    how: [
      'The site fetches data from the PokeAPI and validates everything before using it, both what comes from the API and what is saved in the browser.',
      'The gallery applies search, filters and sorting, and keeps the state in the URL so the link can be shared.',
      'When a Pokémon is opened, the details dialog shows stats, abilities, evolution, shiny art and the cry. It can be compared with another one.',
      'In the arena, the player picks their Pokémon and the opponent (or draws one) and the battle goes turn by turn, with speed deciding who attacks first.',
    ],
    tools: [
      { name: 'Languages', items: 'HTML5, CSS3 and plain JavaScript (ES modules, Web Animations API, Web Audio and WebGL), with inline SVG.' },
      { name: 'Libraries', items: 'GSAP and Lenis, copied and minified into the site itself, with no third-party CDN.' },
      { name: 'Data', items: 'PokeAPI.' },
      { name: 'Quality', items: 'html-validate, Stylelint, ESLint, unit tests with node:test, pa11y and Lighthouse.' },
      { name: 'Publishing', items: 'GitHub Actions (CI) and GitHub Pages.' },
    ],
    practices: [
      'A quality pipeline with HTML, CSS and JavaScript linting, unit tests, checks for links, SEO, sitemap and imports, WCAG 2 AA accessibility and Lighthouse, running on GitHub Actions.',
      'Security: a CSP via meta tag, no external data enters through innerHTML (everything is built through the DOM with textContent), API and localStorage data validated, images only from allowed origins and URL parameters only from allowed lists.',
      'Accessibility: aria-current, live region announcements, buttons with aria-pressed, managed focus in dialogs, 44 px touch targets and AA contrast.',
      'SEO: canonical, Open Graph, Twitter Cards, JSON-LD, robots.txt, sitemap.xml and a 404 page.',
    ],
    role:
      'A personal project, built by me from start to finish, with Claude as support on the code and review. I started with the AP2 Web Development assignment and then kept evolving the site on my own.',
    challenges:
      'Building a turn-based battle faithful to the rules of the games (level 50, types, same-type bonus, criticals, accuracy and speed) using only data from the PokeAPI, while keeping many animations (WebGL, GSAP and Lenis) without hurting accessibility, with an option to pause everything and support for the reduced motion preference.',
    nextSteps: [
      'Create an online mode for the battle arena of the site, to play against friends on other devices.',
    ],
  },
}
