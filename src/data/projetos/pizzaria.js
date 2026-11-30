// Pizzaria dos Sete Mares: projeto pessoal que começou na AP1 de Desenvolvimento Web.
export default {
  slug: 'pizzaria-dos-sete-mares',
  status: 'live',
  live: 'https://jpedroferreira07.github.io/pizzaria-dos-sete-mares/',
  repo: 'https://github.com/jpedroferreira07/pizzaria-dos-sete-mares',
  image: 'work/pizzaria-dos-sete-mares.jpg',
  tags: ['HTML5', 'CSS3', 'JavaScript'],
  screens: [
    { src: 'work/shots/pizzaria-1.jpg', pt: 'Início, com o galeão animado atravessando a tempestade', en: 'Home, with the animated galleon sailing through the storm' },
    { src: 'work/shots/pizzaria-2.jpg', pt: 'Cardápio com filtro por categoria e seletor de tamanho', en: 'Menu with a category filter and size selector' },
    { src: 'work/shots/pizzaria-3.jpg', pt: 'Contato, com o formulário da garrafa e o selo Aberto agora', en: 'Contact, with the bottle form and the Open now badge' },
  ],
  pt: {
    title: 'Pizzaria dos Sete Mares',
    area: 'Site · Pessoal',
    summary:
      'Site de uma pizzaria pirata fictícia, com cardápio interativo, pedido pelo WhatsApp e um galeão animado atravessando a tempestade.',
    context:
      'Nasceu como trabalho da AP1 de Desenvolvimento Web no Ibmec e foi evoluído depois, com animações autorais, cardápio interativo, acessibilidade e um pipeline de qualidade.',
    purpose:
      'Praticar HTML, CSS e JavaScript puros, sem frameworks, criando uma experiência completa e divertida: de uma identidade temática de piratas ao cardápio que leva o pedido direto para o WhatsApp.',
    highlights: [
      'Hero animado com galeão balançando em mar revolto, com chuva e raios feitos só com SVG e CSS.',
      'Cardápio com 12 sabores, filtro por categoria e seletor de tamanho (P, M e G) que atualiza os preços.',
      'Botão Pedir que abre o WhatsApp já com o sabor e o tamanho escolhidos.',
      'Formulário de contato com máscara de telefone e validação campo a campo. Ao enviar, a folha vira um pergaminho, entra numa garrafa e mergulha até o fundo do mar.',
      'Selo "Aberto agora / Fechado" calculado pelo horário do visitante.',
      'Transição entre páginas em que um navio atravessa a tela seguindo a ordem do menu, barra de rolagem com um barquinho e bússola que leva ao topo.',
      'Menu hambúrguer acessível, link "pular para o conteúdo", botão para pausar as animações e página 404 temática.',
    ],
    how: [
      'O visitante escolhe a categoria e o tamanho no cardápio, e o preço de cada sabor muda na hora.',
      'O botão Pedir monta a mensagem com o sabor e o tamanho e abre o WhatsApp.',
      'No contato, o formulário valida cada campo e, ao enviar, dispara a animação da garrafa. O envio é simulado: nada sai do navegador.',
      'Entre as páginas, a transição do navio segue a ordem do menu (Início, Cardápio, Contato) e inverte ao voltar.',
    ],
    tools: [
      { name: 'Linguagens', items: 'HTML5 semântico, CSS3 (variáveis, grid, flexbox e animações) e JavaScript puro (Web Animations API e IntersectionObserver).' },
      { name: 'Fontes', items: 'Google Fonts (Cinzel Decorative, Cinzel, Alegreya e Nunito).' },
      { name: 'Qualidade', items: 'html-validate, Stylelint, ESLint, pa11y com axe (WCAG 2 AA) e Lighthouse.' },
      { name: 'Publicação', items: 'GitHub Actions (CI) e GitHub Pages.' },
    ],
    practices: [
      'Pipeline de qualidade que roda localmente e no GitHub Actions a cada push e pull request, e falha se algo estiver errado: HTML, CSS, JavaScript, links e SEO, acessibilidade e Lighthouse acima de 90.',
      'Acessibilidade verificada com pa11y, axe e Lighthouse (nota 100): contraste mínimo de 4,5:1, foco visível, navegação completa por teclado, aviso "abre em nova aba" e respeito a prefers-reduced-motion e ao botão Pausar animações.',
      'Segurança: CSP por meta, sem scripts inline e sem bibliotecas de terceiros além das fontes, dados do visitante inseridos sempre com textContent e links externos com rel="noopener noreferrer".',
      'Variáveis, componentes e animações organizados no CSS em camadas: variáveis, base, componentes, páginas, responsivo e animações.',
    ],
    role:
      'Projeto pessoal, desenvolvido por mim do começo ao fim: identidade temática, textos, código, animações e pipeline de qualidade, com apoio do Claude no código e na revisão.',
    challenges:
      'Criar animações autorais só com SVG, CSS e a Web Animations API, sem nenhuma biblioteca, e ainda assim manter o site acessível: tudo respeita a preferência de reduzir movimento e pode ser pausado pelo rodapé. A animação da garrafa, que dura cerca de 5 segundos, foi a que mais exigiu cuidado.',
  },
  en: {
    title: 'Pizzaria dos Sete Mares',
    area: 'Website · Personal',
    summary:
      'Website for a fictional pirate pizzeria, with an interactive menu, WhatsApp ordering and an animated galleon sailing through a storm.',
    context:
      'It started as the AP1 assignment for Web Development at Ibmec and was expanded afterwards, with original animations, an interactive menu, accessibility and a quality pipeline.',
    purpose:
      'To practice plain HTML, CSS and JavaScript, with no frameworks, building a complete and fun experience: from a pirate-themed identity to a menu that sends the order straight to WhatsApp.',
    highlights: [
      'Animated hero with a galleon rocking on a rough sea, with rain and lightning made with just SVG and CSS.',
      'Menu with 12 flavors, a category filter and a size selector (S, M and L) that updates the prices.',
      'An Order button that opens WhatsApp with the chosen flavor and size already filled in.',
      'Contact form with a phone mask and field-by-field validation. On submit, the sheet becomes a parchment, goes into a bottle and dives to the sea floor.',
      'An "Open now / Closed" badge computed from the visitor\'s time.',
      'A page transition where a ship crosses the screen following the menu order, a scrollbar with a little boat and a compass that goes back to the top.',
      'Accessible hamburger menu, "skip to content" link, a button to pause the animations and a themed 404 page.',
    ],
    how: [
      'The visitor picks the category and size on the menu, and the price of each flavor changes instantly.',
      'The Order button builds the message with the flavor and size and opens WhatsApp.',
      'On the contact page, the form validates each field and, on submit, plays the bottle animation. Sending is simulated: nothing leaves the browser.',
      'Between pages, the ship transition follows the menu order (Home, Menu, Contact) and reverses when going back.',
    ],
    tools: [
      { name: 'Languages', items: 'Semantic HTML5, CSS3 (variables, grid, flexbox and animations) and plain JavaScript (Web Animations API and IntersectionObserver).' },
      { name: 'Fonts', items: 'Google Fonts (Cinzel Decorative, Cinzel, Alegreya and Nunito).' },
      { name: 'Quality', items: 'html-validate, Stylelint, ESLint, pa11y with axe (WCAG 2 AA) and Lighthouse.' },
      { name: 'Publishing', items: 'GitHub Actions (CI) and GitHub Pages.' },
    ],
    practices: [
      'A quality pipeline that runs locally and on GitHub Actions on every push and pull request, and fails if anything is wrong: HTML, CSS, JavaScript, links and SEO, accessibility and Lighthouse above 90.',
      'Accessibility checked with pa11y, axe and Lighthouse (score 100): minimum 4.5:1 contrast, visible focus, full keyboard navigation, an "opens in a new tab" notice and support for prefers-reduced-motion and the Pause animations button.',
      'Security: a CSP via meta tag, no inline scripts and no third-party libraries besides the fonts, visitor data always inserted with textContent and external links with rel="noopener noreferrer".',
      'CSS organized in layers: variables, base, components, pages, responsive and animations.',
    ],
    role:
      'A personal project, built by me from start to finish: themed identity, copy, code, animations and quality pipeline, with Claude as support on the code and review.',
    challenges:
      'Building original animations with just SVG, CSS and the Web Animations API, with no libraries, while keeping the site accessible: everything respects the reduced motion preference and can be paused from the footer. The bottle animation, which lasts about 5 seconds, took the most care.',
  },
}
