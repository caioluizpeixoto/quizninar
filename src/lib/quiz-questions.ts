
export type Question = {
  id: number;
  key: string;
  text: string;
  type: 'radio' | 'text' | 'number';
  options?: {
    text: string;
    value: string;
  }[];
};

export const quizQuestions: Question[] = [
  {
    id: 1,
    key: 'userName',
    text: 'Primeiro, qual é o seu nome?',
    type: 'text',
  },
  {
    id: 2,
    key: 'babyName',
    text: 'Qual é o nome do seu bebê?',
    type: 'text',
  },
  {
    id: 3,
    key: 'babyAge',
    text: 'E qual a idade dele(a) em meses?',
    type: 'number',
  },
  {
    id: 4,
    key: 'sleepHours',
    text: 'Quantas horas seguidas você costuma dormir por noite desde que seu bebê nasceu?',
    type: 'radio',
    options: [
      { text: 'Menos de 3 horas', value: 'Menos de 3 horas' },
      { text: 'Entre 3 e 5 horas', value: 'Entre 3 e 5 horas' },
      { text: 'Mais de 5 horas (raramente)', value: 'Mais de 5 horas (raramente)' },
      { text: 'Não consigo contar, é tudo picado', value: 'Não consigo contar, é tudo picado' },
    ],
  },
  {
    id: 5,
    key: 'nightWakings',
    text: 'Com que frequência seu bebê acorda durante a madrugada?',
    type: 'radio',
    options: [
      { text: '1 a 2 vezes', value: '1 a 2 vezes' },
      { text: '3 a 4 vezes', value: '3 a 4 vezes' },
      { text: 'Mais de 5 vezes', value: 'Mais de 5 vezes' },
      { text: 'Parece que a cada hora', value: 'Parece que a cada hora' },
    ],
  },
  {
    id: 6,
    key: 'sleepPredictability',
    text: 'Você sente que o sono do seu bebê é previsível ou sempre uma surpresa?',
    type: 'radio',
    options: [
      { text: 'Totalmente imprevisível', value: 'Totalmente imprevisível' },
      { text: 'Às vezes acerta, às vezes não', value: 'Às vezes acerta, às vezes não' },
      { text: 'Tenho uma vaga ideia do que esperar', value: 'Tenho uma vaga ideia do que esperar' },
      { text: 'É minimamente previsível', value: 'É minimamente previsível' },
    ],
  },
  {
    id: 7,
    key: 'scheduleTracking',
    text: 'Você anota ou controla os horários de sono, alimentação e trocas de fralda?',
    type: 'radio',
    options: [
      { text: 'Sim, anoto tudo', value: 'Sim, anoto tudo' },
      { text: 'Tento, mas me perco', value: 'Tento, mas me perco' },
      { text: 'Não, não consigo organizar', value: 'Não, não consigo organizar' },
      { text: 'Não sabia que era importante', value: 'Não sabia que era importante' },
    ],
  },
  {
    id: 8,
    key: 'dailyFeeling',
    text: 'Como você se sente na maior parte dos dias?',
    type: 'radio',
    options: [
      { text: 'Exausta', value: 'Exausta' },
      { text: 'Ansiosa e sobrecarregada', value: 'Ansiosa e sobrecarregada' },
      { text: 'Cansada, mas aguentando', value: 'Cansada, mas aguentando' },
      { text: 'Frustrada com a situação', value: 'Frustrada com a situação' },
    ],
  },
  {
    id: 9,
    key: 'relaxSounds',
    text: 'Você já tentou usar sons relaxantes ou ruídos brancos para ajudar no sono?',
    type: 'radio',
    options: [
      { text: 'Sim, mas não funcionou', value: 'Sim, mas não funcionou' },
      { text: 'Sim, ajuda um pouco', value: 'Sim, ajuda um pouco' },
      { text: 'Não, nunca tentei', value: 'Não, nunca tentei' },
      { text: 'Não sei como usar', value: 'Não sei como usar' },
    ],
  },
  {
    id: 10,
    key: 'nightWakingResponse',
    text: 'Quando seu bebê acorda chorando à noite, como você reage?',
    type: 'radio',
    options: [
      { text: 'Pego no colo imediatamente', value: 'Pego no colo imediatamente' },
      { text: 'Espero um pouco para ver se ele volta a dormir', value: 'Espero um pouco para ver se ele volta a dormir' },
      { text: 'Ofereço o peito ou mamadeira', value: 'Ofereço o peito ou mamadeira' },
      { text: 'Fico nervosa e não sei o que fazer', value: 'Fico nervosa e não sei o que fazer' },
    ],
  },
  {
    id: 11,
    key: 'moodImpact',
    text: 'Você sente que o sono ruim do bebê afeta seu humor e sua paciência durante o dia?',
    type: 'radio',
    options: [
      { text: 'Sim, totalmente', value: 'Sim, totalmente' },
      { text: 'Sim, fico mais irritada', value: 'Sim, fico mais irritada' },
      { text: 'Às vezes, nos dias piores', value: 'Às vezes, nos dias piores' },
      { text: 'Tento não deixar afetar', value: 'Tento não deixar afetar' },
    ],
  },
  {
    id: 12,
    key: 'sleepMethodResearch',
    text: 'Você já pesquisou métodos ou técnicas para melhorar o sono do bebê?',
    type: 'radio',
    options: [
      { text: 'Sim, pesquisei muito, mas me sinto perdida', value: 'Sim, pesquisei muito, mas me sinto perdida' },
      { text: 'Sim, tentei algumas coisas, mas sem sucesso', value: 'Sim, tentei algumas coisas, mas sem sucesso' },
      { text: 'Não, estou muito cansada para pesquisar', value: 'Não, estou muito cansada para pesquisar' },
      { text: 'Não, prefiro seguir meu instinto', value: 'Não, prefiro seguir meu instinto' },
    ],
  },
  {
    id: 13,
    key: 'methodInterest',
    text: 'Se existisse um método simples, com apoio de um app que organiza a rotina do bebê e ajuda a melhorar o sono da família, você gostaria de experimentar?',
    type: 'radio',
    options: [
      { text: 'Sim, com certeza!', value: 'Sim, com certeza!' },
      { text: 'Sim, preciso de ajuda', value: 'Sim, preciso de ajuda' },
      { text: 'Gostaria de saber mais', value: 'Gostaria de saber mais' },
      { text: 'Tenho interesse', value: 'Tenho interesse' },
    ],
  },
];
