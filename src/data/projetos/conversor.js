// Conversor de Temperatura: primeiro projeto pessoal, em Python.
export default {
  slug: 'conversor-temperatura',
  status: 'code',
  live: '',
  repo: 'https://github.com/jpedroferreira07/conversor-temperatura',
  image: 'work/conversor-temperatura.jpg',
  tags: ['Python 3'],
  screens: [
    { src: 'work/shots/conversor-1.jpg', pt: 'Versão 1: um bloco if/elif para cada conversão', en: 'Version 1: an if/elif block for each conversion' },
    { src: 'work/shots/conversor-2.jpg', pt: 'Versão 2: uma função para cada conta', en: 'Version 2: a function for each formula' },
    { src: 'work/shots/conversor-3.jpg', pt: 'Execução das duas versões no terminal', en: 'Both versions running in the terminal' },
  ],
  pt: {
    title: 'Conversor de Temperatura',
    area: 'Python · Pessoal',
    summary:
      'Meu primeiro projeto pessoal na faculdade: um programa em Python que converte temperaturas entre Celsius, Fahrenheit e Kelvin.',
    context:
      'Feito para aprender lógica de programação e Python. As duas versões ficaram no repositório para mostrar a evolução do código.',
    purpose:
      'Automatizar o cálculo de conversão entre as principais escalas termométricas e, ao mesmo tempo, aprender lógica de programação: condições, entrada e saída de dados e, depois, funções.',
    highlights: [
      'Converte nas seis direções entre Celsius, Fahrenheit e Kelvin (C para F, F para C, C para K, K para C, F para K e K para F).',
      'Versão 1, do jeito que fiz no começo: um bloco if/elif para cada conversão, com a conta escrita dentro.',
      'Versão 2, evoluída: a conta de cada conversão virou uma função com nome claro, como celsius_para_fahrenheit, e o programa principal só pergunta, chama a função certa e mostra o resultado.',
      'Resultado sempre com duas casas decimais.',
      'README com passo a passo para rodar em Windows, Linux e macOS e prints da execução de cada versão.',
    ],
    how: [
      'O programa pergunta entre quais escalas fazer a conversão (por exemplo, "F para C").',
      'Pede a temperatura na escala de origem.',
      'Calcula o resultado, direto no bloco if/elif na versão 1 ou chamando a função certa na versão 2.',
      'Mostra a temperatura convertida com duas casas decimais.',
    ],
    tools: [{ name: 'Linguagem', items: 'Python 3.' }],
    practices: [
      'As duas versões ficaram no mesmo repositório, para mostrar a evolução do código em vez de apagar o primeiro jeito de fazer.',
      'Cada conta passou a ter um nome que explica o que ela faz e a ficar escrita em um lugar só.',
      'As funções podem ser reaproveitadas em outros programas, e é mais fácil achar e corrigir uma fórmula sem mexer no resto do código.',
    ],
    role: 'Projeto individual: foi o meu primeiro projeto sozinho na faculdade, escrito, testado e documentado por mim.',
    challenges:
      'Sair de um programa em que a conta ficava repetida dentro de cada if/elif para um em que cada fórmula virou uma função com nome. Foi o primeiro contato prático com a ideia de separar responsabilidades e reaproveitar código.',
  },
  en: {
    title: 'Temperature Converter',
    area: 'Python · Personal',
    summary:
      'My first personal project at university: a Python program that converts temperatures between Celsius, Fahrenheit and Kelvin.',
    context:
      'Built to learn programming logic and Python. Both versions are kept in the repository to show how the code evolved.',
    purpose:
      'To automate the conversion between the main temperature scales and, at the same time, learn programming logic: conditions, input and output and, later, functions.',
    highlights: [
      'Converts in all six directions between Celsius, Fahrenheit and Kelvin (C to F, F to C, C to K, K to C, F to K and K to F).',
      'Version 1, the way I wrote it at the start: an if/elif block for each conversion, with the formula written inside.',
      'Version 2, evolved: each formula became a function with a clear name, such as celsius_para_fahrenheit, and the main program only asks, calls the right function and shows the result.',
      'The result is always shown with two decimal places.',
      'A README with steps to run on Windows, Linux and macOS and screenshots of each version running.',
    ],
    how: [
      'The program asks between which scales to convert (for example, "F to C").',
      'It asks for the temperature in the source scale.',
      'It calculates the result, directly in the if/elif block in version 1 or by calling the right function in version 2.',
      'It shows the converted temperature with two decimal places.',
    ],
    tools: [{ name: 'Language', items: 'Python 3.' }],
    practices: [
      'Both versions live in the same repository, to show how the code evolved instead of deleting the first way of doing it.',
      'Each formula got a name that explains what it does and is written in a single place.',
      'The functions can be reused in other programs, and it is easier to find and fix a formula without touching the rest of the code.',
    ],
    role: 'An individual project: it was my first project on my own at university, written, tested and documented by me.',
    challenges:
      'Moving from a program where the formula was repeated inside each if/elif to one where each formula became a named function. It was my first hands-on contact with the idea of separating responsibilities and reusing code.',
  },
}
