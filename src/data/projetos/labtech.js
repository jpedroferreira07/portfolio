// LabTech: design do aplicativo do Laboratório de Tecnologia do Ibmec Barra da Tijuca.
// Projeto da disciplina de Design Gráfico e User Experience, feito no Figma.
export default {
  slug: 'labtech',
  status: 'code',
  // protótipo interativo no Figma; gera o botão "Abrir aplicativo"
  app: 'https://www.figma.com/proto/950IR04Vy9HjD45UaAFqhG/8003-LabTech-IBMEC---App?node-id=3-2&starting-point-node-id=3%3A2',
  repo: 'https://github.com/jpedroferreira07/labtech',
  image: 'work/labtech.jpg',
  tags: ['Figma', 'UI/UX', 'Prototipagem', 'Design gráfico', 'Identidade visual'],
  screens: [
    { src: 'work/shots/labtech-1.jpg', center: true, pt: 'Tela de login, com a logo do LabTech', en: 'Login screen, with the LabTech logo' },
    { src: 'work/shots/labtech-2.jpg', center: true, pt: 'Início: números do lab, acesso rápido e projetos recentes', en: 'Home: lab numbers, quick access and recent projects' },
    { src: 'work/shots/labtech-3.jpg', center: true, pt: 'Projetos do Laboratório, com busca e filtros por área', en: 'Lab projects, with search and filters by area' },
    { src: 'work/shots/labtech-4.jpg', center: true, pt: 'Meus Projetos, com editar, excluir e novo projeto', en: 'My Projects, with edit, delete and new project' },
    { src: 'work/shots/labtech-5.jpg', center: true, pt: 'Perfil do aluno', en: 'Student profile' },
    { src: 'work/shots/labtech-6.jpg', center: true, pt: 'Criar conta', en: 'Create account' },
    { src: 'work/shots/labtech-7.jpg', center: true, pt: 'Editar projeto: capa, curso, descrição e status', en: 'Edit project: cover, course, description and status' },
    { src: 'work/shots/labtech-8.jpg', center: true, pt: 'Novo projeto', en: 'New project' },
    { src: 'work/shots/labtech-9.jpg', center: true, pt: 'Meu calendário, com os eventos do dia', en: 'My calendar, with the day\'s events' },
    { src: 'work/shots/labtech-10.jpg', center: true, pt: 'Novo evento: título, data, horário e tipo', en: 'New event: title, date, time and type' },
  ],
  pt: {
    title: 'LabTech',
    area: 'Design de aplicativo · Faculdade',
    summary:
      'Design do aplicativo do Laboratório de Tecnologia do Ibmec Barra da Tijuca, com protótipo interativo no Figma. Participei de todo o design das telas e criei a logo.',
    context:
      'Projeto da disciplina de Design Gráfico e User Experience no Ibmec Barra da Tijuca, feito no Figma.',
    purpose:
      'Dar aos alunos um lugar para acompanhar o que acontece no Laboratório de Tecnologia: ver os projetos do lab, enviar os próprios projetos e gerenciar o perfil, tudo em um aplicativo de celular.',
    highlights: [
      'Login com e-mail e senha, opção de lembrar a senha, recuperação de senha e entrada com Google, Facebook e GitHub.',
      'Tela inicial com saudação, números do lab (projetos, meus projetos e cursos), acesso rápido e projetos recentes.',
      'Projetos do Laboratório, com busca e filtros por área, como Análise e Desenvolvimento de Sistemas, Ciência de Dados e IA e Engenharia de Software.',
      'Meus Projetos, para ver os projetos enviados, editar, excluir e criar um novo.',
      'Criar conta com nome, e-mail e senha, e formulário para enviar um novo projeto ou editar um existente, com capa, curso, descrição e status.',
      'Perfil do aluno, com dados do curso, carteirinha virtual, calendário e saída da conta.',
      'Calendário mensal com os eventos do dia e formulário de novo evento (acadêmico, de laboratório ou pessoal).',
      'Navegação por barra inferior com Início, Laboratório, Meus Projetos e Perfil.',
    ],
    tools: [
      { name: 'Design e protótipo', items: 'Figma, com protótipo interativo para iPhone.' },
      { name: 'Logo', items: 'Criada por mim, no estilo pixel, com o mascote robô, em arquivo vetorial (SVG).' },
    ],
    role:
      'Ajudei em todo o design do aplicativo, das telas e da navegação ao protótipo interativo, e fui o responsável por criar a logo do LabTech.',
  },
  en: {
    title: 'LabTech',
    area: 'App design · University',
    summary:
      "Design of the Ibmec Barra da Tijuca Technology Lab app, with an interactive prototype in Figma. I took part in the whole screen design and created the logo.",
    context:
      'A project for the Graphic Design and User Experience course at Ibmec Barra da Tijuca, made in Figma.',
    purpose:
      'Give students one place to follow what happens in the Technology Lab: browse the lab projects, submit their own and manage their profile, all in a mobile app.',
    highlights: [
      'Login with email and password, a remember-me option, password recovery and sign-in with Google, Facebook and GitHub.',
      'Home screen with a greeting, lab numbers (projects, my projects and courses), quick access and recent projects.',
      'Lab Projects, with search and filters by area, such as Systems Analysis and Development, Data Science and AI and Software Engineering.',
      'My Projects, to see submitted projects, edit, delete and create a new one.',
      'Create account with name, email and password, and a form to submit a new project or edit an existing one, with cover, course, description and status.',
      'Student profile, with course data, virtual ID card, calendar and sign out.',
      'Monthly calendar with the day\'s events and a new event form (academic, lab or personal).',
      'Bottom bar navigation with Home, Lab, My Projects and Profile.',
    ],
    tools: [
      { name: 'Design and prototype', items: 'Figma, with an interactive iPhone prototype.' },
      { name: 'Logo', items: 'Created by me, in a pixel style with the robot mascot, as a vector file (SVG).' },
    ],
    role:
      'I helped with the whole app design, from the screens and navigation to the interactive prototype, and I was responsible for creating the LabTech logo.',
  },
}
