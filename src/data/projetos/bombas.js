// Sistema Programável de Três Bombas: trabalho de Arquitetura de Computadores (AP1), feito em grupo.
// Arduino Mega 2560 que controla três bombas (LEDs) pelo nível de três reservatórios (potenciômetros),
// montado numa caixa impressa em 3D.
export default {
  slug: 'bombas',
  status: 'code',
  repo: 'https://github.com/jpedroferreira07/sistema-prog-tres-bombas',
  // explicação completa do trabalho, feita pelo professor
  guide: 'https://claytonjasilva.github.io/arq_aulas/trabalho_ap1_tres_bombas.html',
  image: 'work/bombas.jpg',
  tags: ['Arduino Mega 2560', 'C/C++', 'Eletrônica', 'Impressão 3D'],
  video: { src: 'videos/bombas.mp4', poster: 'work/bombas.jpg' },
  screens: [
    { src: 'work/shots/bombas-1.webp', pt: 'Caixa do sistema em vista explodida, com tampa, placa e Arduino Mega', en: 'The system enclosure in an exploded view, with lid, board and Arduino Mega' },
    { src: 'work/shots/bombas-4.webp', pt: 'Diagrama de ligação no protoboard: Arduino Mega, três blocos com potenciômetro e LEDs, display de 7 segmentos e buzzer', en: 'Breadboard wiring diagram: Arduino Mega, three blocks with a potentiometer and LEDs, a 7-segment display and a buzzer' },
    { src: 'work/shots/bombas-2.webp', pt: 'Display mostrando a faixa 6 e os três reservatórios com seus níveis', en: 'Display showing band 6 and the three reservoirs with their levels' },
    { src: 'work/shots/bombas-3.webp', pt: 'Caixa pronta: PLA, Ultimaker 3, 165 × 112 × 55 mm e 14 parafusos M3', en: 'Finished enclosure: PLA, Ultimaker 3, 165 × 112 × 55 mm and 14 M3 screws' },
    { src: 'work/shots/bombas-5.webp', pt: 'Passo 2 da montagem: placa soldada fixada nos pilares', en: 'Assembly step 2: the soldered board fixed on the pillars' },
    { src: 'work/shots/bombas-6.webp', pt: 'Passo 5 da montagem: jumpers do protoboard aos pinos do Mega', en: 'Assembly step 5: jumpers from the board to the Mega pins' },
    { src: 'work/shots/bombas-7.webp', pt: 'Funcionamento: a bomba 2 liga com o reservatório abaixo de 30%', en: 'Operation: pump 2 turns on with the reservoir below 30%' },
  ],
  pt: {
    title: 'Sistema Programável de Três Bombas',
    area: 'Hardware · Faculdade',
    summary:
      'Sistema programável que controla três bombas pelo nível de três reservatórios, com display, LEDs e alarme, montado num Arduino Mega e protegido por uma caixa impressa em 3D. Ajudei em todas as partes: montagem da placa, programação e projeto da caixa.',
    context:
      'Trabalho de Arquitetura de Computadores no Ibmec Barra da Tijuca, feito em grupo, que vale 30% da primeira nota.',
    purpose:
      'Praticar eletrônica, programação de microcontrolador e montagem física simulando o controle de bombas.',
    highlights: [
      'Três potenciômetros simulam o nível de três reservatórios, de 0 a 100%.',
      'Cada bomba, representada por um LED, liga abaixo de 30%, desliga acima de 80% e mantém o estado entre os dois valores.',
      'O display de 7 segmentos mostra a faixa do nível de 1 a 9: quanto maior o nível, maior o dígito.',
      'Alarme preventivo por LED e alarme corretivo com buzzer.',
      'Caixa de PLA de 165 × 112 × 55 mm, impressa na Ultimaker 3 sem suporte, com LEDs visíveis e controles por fora.',
      'Montagem em 6 passos: base, placa nos pilares, tampa, Arduino Mega sob a tampa, jumpers e fechamento.',
    ],
    how: [
      'Três potenciômetros simulam o nível de três reservatórios, de 0 a 100%.',
      'O Arduino Mega lê cada nível e decide sobre a bomba daquele reservatório, representada por um LED.',
      'A bomba liga abaixo de 30%, desliga acima de 80% e mantém o estado entre os dois valores, o que evita liga e desliga rápido.',
      'O display de 7 segmentos mostra a faixa de nível, de 1 a 9.',
      'O alarme preventivo acende um LED quando o nível está perto do limite, e o alarme corretivo toca o buzzer quando passa dele.',
      'Tudo fica numa caixa impressa em 3D, com os LEDs visíveis e o Mega preso de cabeça para baixo sob a tampa.',
    ],
    tools: [
      { name: 'Microcontrolador', items: 'Arduino Mega 2560, programado em C/C++.' },
      { name: 'Componentes', items: '3 potenciômetros, LEDs e resistores, display de 7 segmentos D5611, buzzer e jumpers.' },
      { name: 'Impressão 3D', items: 'Ultimaker 3, PLA, camada de 0,2 mm, sem suportes, e 14 parafusos M3.' },
    ],
    practices: [
      'As bombas são simuladas por LEDs e o nível de cada reservatório vem de um potenciômetro, de 0 a 100%.',
      'Controle com histerese: a bomba liga abaixo de 30%, desliga acima de 80% e mantém o estado no meio, para não ficar ligando e desligando.',
      'Dois alarmes: um preventivo (LED) e um corretivo (buzzer). O display mostra a faixa de nível de 1 a 9.',
      'Diagrama de ligação no protoboard antes da montagem final, e montagem em etapas: base, placa nos pilares, tampa, Mega sob a tampa, jumpers e fechamento.',
      'Caixa projetada para imprimir sem suportes (165 × 112 × 55 mm), com os LEDs visíveis e o Arduino preso de cabeça para baixo sob a tampa.',
    ],
    role:
      'Ajudei em todas as partes do projeto, trabalhando em grupo: na montagem da placa, na programação e no projeto da caixa impressa em 3D.',
    challenges:
      'Fazer tudo caber e funcionar numa caixa só: soldar a placa com LEDs e resistores, ligar potenciômetros, display e buzzer ao Mega e projetar uma caixa que imprimisse sem suporte, com os LEDs visíveis e o Arduino preso de cabeça para baixo sob a tampa.',
  },
  en: {
    title: 'Programmable Three-Pump System',
    area: 'Hardware · University',
    summary:
      'A programmable system that controls three pumps from the level of three reservoirs, with a display, LEDs and an alarm, built on an Arduino Mega and protected by a 3D-printed enclosure. I helped with every part: board assembly, programming and the enclosure design.',
    context:
      'A Computer Architecture project at Ibmec Barra da Tijuca, done in a group, worth 30% of the first-term grade.',
    purpose:
      'Practice electronics, microcontroller programming and physical assembly by simulating pump control.',
    highlights: [
      'Three potentiometers simulate the level of three reservoirs, from 0 to 100%.',
      'Each pump, shown as an LED, turns on below 30%, off above 80% and keeps its state in between.',
      'The 7-segment display shows the level band from 1 to 9: the higher the level, the higher the digit.',
      'Preventive alarm on an LED and corrective alarm with a buzzer.',
      'A 165 × 112 × 55 mm PLA enclosure printed on an Ultimaker 3 with no supports, LEDs visible and controls on the outside.',
      'Six assembly steps: base, board on the pillars, lid, Arduino Mega under the lid, jumpers and closing.',
    ],
    how: [
      'Three potentiometers simulate the level of three reservoirs, from 0 to 100%.',
      "The Arduino Mega reads each level and decides about that reservoir's pump, represented by an LED.",
      'The pump turns on below 30%, off above 80% and holds its state between the two values, which avoids rapid on-off switching.',
      'The 7-segment display shows the level band, from 1 to 9.',
      'The preventive alarm lights an LED when the level nears the limit, and the corrective alarm sounds the buzzer when it passes it.',
      'Everything sits in a 3D-printed case, with the LEDs visible and the Mega bolted upside down under the lid.',
    ],
    tools: [
      { name: 'Microcontroller', items: 'Arduino Mega 2560, programmed in C/C++.' },
      { name: 'Components', items: '3 potentiometers, LEDs and resistors, D5611 7-segment display, buzzer and jumpers.' },
      { name: '3D printing', items: 'Ultimaker 3, PLA, 0.2 mm layers, no supports, and 14 M3 screws.' },
    ],
    practices: [
      'The pumps are simulated by LEDs and each reservoir level comes from a potentiometer, from 0 to 100%.',
      'Control with hysteresis: a pump turns on below 30%, off above 80% and holds its state in between, so it does not keep switching.',
      'Two alarms: a preventive one (LED) and a corrective one (buzzer). The display shows the level band from 1 to 9.',
      'A breadboard wiring diagram before the final assembly, and assembly in steps: base, board on the pillars, lid, Mega under the lid, jumpers and closing.',
      'An enclosure designed to print without supports (165 × 112 × 55 mm), with the LEDs visible and the Arduino bolted upside down under the lid.',
    ],
    role:
      'I helped with every part of the project, working in a group: the board assembly, the programming and the design of the 3D-printed enclosure.',
    challenges:
      'Making everything fit and work in a single enclosure: soldering the board with LEDs and resistors, wiring the potentiometers, display and buzzer to the Mega, and designing a case that prints without supports, with the LEDs visible and the Arduino bolted upside down under the lid.',
  },
}
