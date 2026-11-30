// Foi isso que eu pedi?: projeto em grupo de Métodos Ágeis de Desenvolvimento de Software (Ibmec).
export default {
  slug: 'foi-isso-que-eu-pedi',
  status: 'live',
  live: 'https://jpedroferreira07.github.io/foi-isso-que-eu-pedi/',
  repo: 'https://github.com/jpedroferreira07/foi-isso-que-eu-pedi',
  image: 'work/foi-isso-que-eu-pedi.jpg',
  tags: ['HTML', 'JavaScript', 'ScrumBan', 'Miro', 'Notion'],
  screens: [
    { src: 'work/shots/foiisso-1.jpg', pt: 'Jogo montado: tabuleiro, Manual do Professor e cartas', en: 'The assembled game: board, Teacher\'s Manual and cards' },
    { src: 'work/shots/foiisso-2.jpg', center: true, pt: 'Apresentação final: tutorial do app projetado', en: 'Final presentation: tutorial of the projected app' },
    { src: 'work/shots/foiisso-3.jpg', center: true, pt: 'Tabuleiro, cartas e peões', en: 'Board, cards and pawns' },
    { src: 'work/shots/foi-isso-1.jpg', pt: 'Validador de prompts offline', en: 'Offline prompt validator' },
    { src: 'work/shots/foi-isso-2.jpg', pt: 'Página inicial do site', en: 'Site home page' },
  ],
  video: {
    // vídeo que ensina como jogar (Manual do Professor), servido pelo GitHub Pages do projeto
    src: 'https://jpedroferreira07.github.io/foi-isso-que-eu-pedi/video-de-apresentacao/Manual_do_Professor_video.mp4',
  },
  pt: {
    title: 'Foi isso que eu pedi?',
    area: 'Jogo analógico + Validador offline · Faculdade',
    summary:
      'Jogo de tabuleiro analógico com validador de prompts que funciona 100% sem internet, criado para ensinar Engenharia de Prompt Ética a professores e alunos de escolas públicas e privadas sem conectividade ou com conexão de baixa qualidade, combatendo a exclusão no aprendizado de IA Generativa.',
    context:
      'Projeto em grupo da disciplina de Métodos Ágeis de Desenvolvimento de Software no Ibmec, feito pela equipe Os Metodicamente Ágeis com o framework ScrumBan, entre 29/09 e 17/11/2026, e apresentado a uma banca.',
    purpose:
      'Mais de 8 mil escolas brasileiras não têm acesso à internet. O desafio da disciplina era ensinar a usar IA generativa sem estar na nuvem, e a resposta foi o design lúdico: um jogo físico funcional e um protótipo de alta fidelidade de um validador de prompts que funcione offline e simule uma IA.',
    highlights: [
      'Jogo físico Cidade-Prompt, ano 2050: tabuleiro, cartas de problema e de superpoder e 4 robôs para os jogadores atravessarem a cidade conversando com a IA.',
      'Cada casa traz um desafio de nível fácil, médio ou difícil, com tempo limitado para escrever o prompt, e as cartas de superpoder viram a partida.',
      'Manual do Professor com as regras e o passo a passo da aula, para conduzir o jogo sem treinamento prévio, e vídeo de apresentação do manual.',
      'Validador de prompts em um único arquivo HTML que roda no navegador sem nenhuma chamada à internet.',
      'O validador compara o prompt com o gabarito do desafio, calcula a nota, aponta o que melhorar e alerta sobre dados sensíveis (como CPF), vieses e boas práticas de LGPD.',
      'Site publicado no GitHub Pages com o validador, o vídeo do manual e o registro da apresentação final.',
    ],
    how: [
      'Os jogadores escolhem um dos 4 robôs e percorrem o tabuleiro, do Bairro Aprendiz ao Distrito Engenheiro e ao Centro Mestre.',
      'Em cada casa, tiram uma carta de problema (fácil, média ou difícil) e escrevem um prompt dentro do tempo limite.',
      'O prompt é avaliado pelo validador, que compara com o gabarito do desafio e devolve a nota e o que melhorar.',
      'Cartas de superpoder mudam o rumo da partida, e o professor acompanha tudo pelo Manual do Professor e pela ficha do avaliador.',
    ],
    tools: [
      { name: 'Jogo físico', items: 'Tabuleiro A3, cartas de problema e de superpoder, peças dos 4 robôs, versos das cartas e ficha do avaliador.' },
      { name: 'Design do jogo', items: 'Padrões de design de jogos de Björk, Lundgren e Holopainen (2003), transformados em desafios de carta.' },
      { name: 'Validador', items: 'HTML, CSS e JavaScript em um único arquivo, 100% offline.' },
      { name: 'Gestão do projeto', items: 'Notion (quadro Kanban do ScrumBan, sprints e cerimônias) e Miro (roadmap e visão do produto).' },
      { name: 'Publicação', items: 'GitHub Pages, com manual em PDF, vídeo e documentação do processo.' },
    ],
    practices: [
      'ScrumBan com quadro Kanban (Backlog, A Fazer, Fazendo, Feedback e Pronto), limite de trabalho em andamento (WIP), pontos e Definição de Pronto.',
      '5 sprints, cada uma com planejamento, weeklies, revisão e retrospectiva registradas.',
      'Roadmap, épicos e histórias de usuário documentados, com a exportação do board do Miro no repositório.',
      'Equipe Os Metodicamente Ágeis: Product Owner, Scrum Master e quatro desenvolvedores, entre eles eu.',
      'Apresentação final em 17/11/2026 ao professor e à banca, com uma partida de demonstração e o app projetado na tela.',
    ],
    role:
      'Como desenvolvedor, trabalhei principalmente no conteúdo pedagógico do jogo e no validador. Na Sprint 2, descrevi os 5 elementos do prompt com exemplos de prompt bom e ruim, escolhi os padrões de design de Björk e transformei cada técnica em desafios de carta. Na Sprint 3, escrevi as cartas de contexto. Na Sprint 4, desenvolvi o validador que compara o prompt com o gabarito e dá a nota, além das mensagens de feedback, da tela de resultado e da identidade visual do app. Na Sprint 5, revisei texto e layout, preparei a versão final do Manual do Professor e deixei o validador 100% offline. Em todas as sprints, registrei as weeklies e participei das reuniões de planejamento, revisão e retrospectiva.',
    challenges:
      'O desafio central era ensinar IA generativa sem depender de internet. Isso levou a duas decisões: um jogo analógico que explica a estrutura do prompt, e um validador que simula a avaliação de uma IA dentro de um único arquivo HTML, sem nenhuma chamada externa. No processo, aprendi a trabalhar com ScrumBan na prática, com limite de WIP, cerimônias a cada sprint e evidências visíveis do andamento.',
    nextSteps: [
      'Produzir um artigo científico sobre o jogo e o validador, a partir do que foi construído e testado.',
      'Apresentar o jogo nas escolas, levando o Cidade-Prompt para estudantes e professores. Os dois caminhos foram sugeridos pelo professor e pela banca, que gostaram muito do projeto.',
    ],
  },
  en: {
    title: 'Foi isso que eu pedi? (Is this what I asked for?)',
    area: 'Analog game + Offline validator · University',
    summary:
      'An analog board game with a prompt validator that works 100% offline, created to teach Ethical Prompt Engineering to teachers and students in public and private schools with no connectivity or poor-quality connections, fighting exclusion in Generative AI learning.',
    context:
      'A group project for Agile Software Development Methods at Ibmec, built by the team Os Metodicamente Ágeis with the ScrumBan framework between Sep 29 and Nov 17, 2026, and presented to a panel.',
    purpose:
      'More than 8,000 Brazilian schools have no internet access. The course challenge was how to teach the use of generative AI without being in the cloud, and the answer was playful design: a working physical game and a high-fidelity prototype of a prompt validator that works offline and simulates an AI.',
    highlights: [
      'Physical game Prompt City, year 2050: a board, problem and superpower cards and 4 robots for players to cross the city while talking to the AI.',
      'Each square brings an easy, medium or hard challenge, with a time limit to write the prompt, and superpower cards turn the match around.',
      "A Teacher's Manual with the rules and the lesson step by step, so the game can be run without prior training, plus a presentation video of the manual.",
      'A prompt validator in a single HTML file that runs in the browser with no internet calls.',
      'The validator compares the prompt with the challenge answer key, gives a score, points out what to improve and warns about sensitive data (such as CPF), bias and data protection (LGPD) good practices.',
      'A site published on GitHub Pages with the validator, the manual video and the recording of the final presentation.',
    ],
    how: [
      'Players pick one of 4 robots and move across the board, from Apprentice Neighborhood to Engineer District and Master Center.',
      'On each square they draw a problem card (easy, medium or hard) and write a prompt within the time limit.',
      'The prompt is evaluated by the validator, which compares it with the challenge answer key and returns the score and what to improve.',
      "Superpower cards change the course of the match, and the teacher follows everything through the Teacher's Manual and the evaluator sheet.",
    ],
    tools: [
      { name: 'Physical game', items: 'A3 board, problem and superpower cards, pieces for the 4 robots, card backs and evaluator sheet.' },
      { name: 'Game design', items: 'Game design patterns by Björk, Lundgren and Holopainen (2003), turned into card challenges.' },
      { name: 'Validator', items: 'HTML, CSS and JavaScript in a single file, 100% offline.' },
      { name: 'Project management', items: 'Notion (ScrumBan Kanban board, sprints and ceremonies) and Miro (roadmap and product vision).' },
      { name: 'Publishing', items: 'GitHub Pages, with the PDF manual, video and process documentation.' },
    ],
    practices: [
      'ScrumBan with a Kanban board (Backlog, To Do, Doing, Feedback and Done), work-in-progress (WIP) limits, points and a Definition of Done.',
      '5 sprints, each with planning, weeklies, review and retrospective on record.',
      'Roadmap, epics and user stories documented, with the Miro board export in the repository.',
      'The team Os Metodicamente Ágeis: a Product Owner, a Scrum Master and four developers, me included.',
      'Final presentation on Nov 17, 2026 to the professor and the panel, with a demo match and the app projected on the screen.',
    ],
    role:
      "As a developer, I worked mainly on the game's educational content and on the validator. In Sprint 2, I described the 5 elements of a prompt with good and bad prompt examples, chose the Björk design patterns and turned each technique into card challenges. In Sprint 3, I wrote the context cards. In Sprint 4, I built the validator that compares the prompt with the answer key and gives the score, plus the feedback messages, the result screen and the app's visual identity. In Sprint 5, I reviewed text and layout, prepared the final version of the Teacher's Manual and made the validator 100% offline. In every sprint, I recorded the weeklies and took part in the planning, review and retrospective meetings.",
    challenges:
      'The central challenge was teaching generative AI without relying on the internet. That led to two decisions: an analog game that explains the structure of a prompt, and a validator that simulates an AI evaluation inside a single HTML file, with no external calls. Along the way, I learned to use ScrumBan in practice, with WIP limits, ceremonies every sprint and visible evidence of progress.',
    nextSteps: [
      'Write a scientific paper about the game and the validator, based on what was built and tested.',
      'Take the game to schools, bringing Cidade-Prompt to students and teachers. Both paths were suggested by the professor and the panel, who really liked the project.',
    ],
  },
}
