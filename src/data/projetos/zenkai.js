// Zenkai Sushi: trabalho em grupo (AP2) de Design Gráfico e User Experience (Ibmec).
export default {
  slug: 'zenkai-sushi',
  status: 'live',
  live: 'https://jpedroferreira07.github.io/design-grafico-ux/',
  repo: 'https://github.com/jpedroferreira07/design-grafico-ux',
  image: 'work/zenkai-sushi.jpg',
  tags: ['HTML', 'CSS', 'JavaScript', 'UX'],
  screens: [
    { src: 'work/shots/zenkai-1.jpg', pt: 'Página inicial, com a reserva de mesa', en: 'Home page, with the table booking' },
    { src: 'work/shots/zenkai-2.jpg', pt: 'Cardápio com os pratos especiais', en: 'Menu with the special dishes' },
    { src: 'work/shots/zenkai-3.jpg', pt: 'Galeria de fotos do restaurante', en: 'Restaurant photo gallery' },
    { src: 'work/shots/zenkai-4.jpg', pt: 'Página Sobre nós', en: 'About us page' },
  ],
  pt: {
    title: 'Zenkai Sushi',
    area: 'Site · Design · Faculdade',
    summary:
      'Site de um restaurante japonês temático de Dragon Ball em Shibuya, feito a partir da adaptação de um template de hotel para um novo segmento.',
    context: 'Trabalho em grupo (AP2) de Design Gráfico e User Experience no Ibmec, com quatro integrantes.',
    purpose:
      'Adaptar o template Royal Master Hotel para um novo segmento, um restaurante japonês temático de Dragon Ball em Shibuya, Tóquio. A estrutura de páginas do template foi mantida, e o conteúdo, a identidade visual e as imagens foram refeitos para o restaurante.',
    highlights: [
      'Páginas do briefing: Início, Cardápio, Galeria, Blog e post do blog, além de Sobre nós e Contato.',
      'Abertura com um contador de "poder de luta" e as 7 esferas do dragão e, na troca de página, o Shenlong se formando e as esferas se espalhando.',
      'Faixa na página inicial em que o Goku dispara um Kamehameha com o nome dos pratos.',
      'Reserva de mesa com calendário e horário em português, segundas fechadas e horário de funcionamento.',
      'Fotos novas do restaurante e arte do Goku, recortadas no tamanho exato de cada espaço do template e entregues em WebP.',
      'Acessibilidade e SEO: rótulos em todos os campos, contraste revisado, navegação pelo teclado, títulos em ordem, metadados para compartilhamento e dados estruturados do restaurante.',
    ],
    how: [
      'O template original serviu de base: a estrutura de páginas, os componentes e o código foram mantidos.',
      'Todo o conteúdo, as cores, o logo e as imagens foram trocados pela identidade do Zenkai Sushi, em preto azulado e laranja.',
      'Foram acrescentados os elementos novos (abertura, transição, faixa do Kamehameha e reserva), em arquivos próprios, como css/zenkai-*.css e js/zenkai/.',
      'As imagens foram geradas, recortadas nas dimensões do template e otimizadas, com nomes pensados para SEO.',
    ],
    tools: [
      { name: 'Base', items: 'Template Royal Master Hotel, da Colorlib, adaptado para o novo segmento.' },
      { name: 'Código', items: 'HTML, CSS e JavaScript, com o código novo em arquivos próprios.' },
      { name: 'Imagens', items: 'Fotos do restaurante e arte do Goku criadas com o Gemini, otimizadas em WebP.' },
      { name: 'Publicação', items: 'GitHub Pages.' },
    ],
    role:
      'Ajudei os integrantes do grupo a reestruturar todo o site base, o template Royal Master Hotel, na temática de um restaurante japonês de Dragon Ball: conteúdo, identidade visual e imagens do novo segmento.',
    practices: [
      'Trabalho em grupo de quatro integrantes, seguindo um briefing de páginas.',
      'Imagens originais e otimizadas em pastas separadas, cada foto otimizada com as dimensões do template, texto alternativo e título.',
      'Os banners de fundo, que são imagens de CSS e não aceitam texto alternativo, recebem role="img" e descrição.',
      'Dragon Ball e seus personagens pertencem a Akira Toriyama, Bird Studio, Shueisha e Toei Animation, e são usados apenas para fins acadêmicos.',
    ],
  },
  en: {
    title: 'Zenkai Sushi',
    area: 'Website · Design · University',
    summary:
      'Website for a Dragon Ball themed Japanese restaurant in Shibuya, built by adapting a hotel template to a new segment.',
    context: 'A group assignment (AP2) for Graphic Design and User Experience at Ibmec, with four members.',
    purpose:
      'To adapt the Royal Master Hotel template to a new segment, a Dragon Ball themed Japanese restaurant in Shibuya, Tokyo. The template\'s page structure was kept, and the content, visual identity and images were redone for the restaurant.',
    highlights: [
      'Pages from the brief: Home, Menu, Gallery, Blog and a blog post, plus About us and Contact.',
      'An opening with a "power level" counter and the 7 dragon balls and, on page change, Shenron forming and the balls scattering.',
      'A banner on the home page where Goku fires a Kamehameha spelling out the dishes.',
      'Table booking with a calendar and time in Portuguese, closed on Mondays and opening hours.',
      'New restaurant photos and Goku art, cropped to the exact size of each template slot and delivered in WebP.',
      'Accessibility and SEO: labels on every field, reviewed contrast, keyboard navigation, headings in order, sharing metadata and structured data for the restaurant.',
    ],
    how: [
      'The original template was the base: the page structure, components and code were kept.',
      'All the content, colors, logo and images were replaced with the Zenkai Sushi identity, in bluish black and orange.',
      'The new elements (opening, transition, Kamehameha banner and booking) were added in their own files, such as css/zenkai-*.css and js/zenkai/.',
      'The images were generated, cropped to the template dimensions and optimized, with names chosen for SEO.',
    ],
    tools: [
      { name: 'Base', items: 'The Royal Master Hotel template, by Colorlib, adapted to the new segment.' },
      { name: 'Code', items: 'HTML, CSS and JavaScript, with the new code in its own files.' },
      { name: 'Images', items: 'Restaurant photos and Goku art created with Gemini, optimized as WebP.' },
      { name: 'Publishing', items: 'GitHub Pages.' },
    ],
    role:
      'I helped the group members restructure the whole base site, the Royal Master Hotel template, around the theme of a Dragon Ball Japanese restaurant: content, visual identity and images for the new segment.',
    practices: [
      'A group project with four members, following a page brief.',
      'Original and optimized images in separate folders, each optimized photo with the template dimensions, alt text and title.',
      'Background banners, which are CSS images and do not accept alt text, get role="img" and a description.',
      'Dragon Ball and its characters belong to Akira Toriyama, Bird Studio, Shueisha and Toei Animation, and are used here for academic purposes only.',
    ],
  },
}
