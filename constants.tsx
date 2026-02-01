
import { Punch, Combo, Lesson } from './types';

export const PUNCHES: Punch[] = [
  {
    id: 'jab',
    name: 'Jab (1)',
    description: 'A fundação de todo o boxe. Velocidade, precisão e controle de distância.',
    level: 'Básico',
    svgPath: 'M 10,50 L 80,50 M 80,50 L 70,45 M 80,50 L 70,55',
    tips: ['Mantenha a mão de trás colada ao queixo', 'Gire o punho no final do impacto', 'Retorne a mão mais rápido do que a enviou']
  },
  {
    id: 'cross',
    name: 'Direto (2)',
    description: 'Soco de nocaute. Utiliza a força rotacional de todo o corpo.',
    level: 'Básico',
    svgPath: 'M 10,30 L 70,70 M 70,70 L 60,60 M 70,70 L 75,60',
    tips: ['Gire o pé de trás (esmagar a barata)', 'Transfira o peso para a perna da frente', 'Não telegrafe recuando o braço antes de bater']
  },
  {
    id: 'lhook',
    name: 'Cruzado Esquerda (3)',
    description: 'Poder lateral devastador para contornar a guarda.',
    level: 'Intermediário',
    svgPath: 'M 20,50 C 20,20 80,20 80,50',
    tips: ['Cotovelo alinhado horizontalmente com o punho', 'Pivot vigoroso no pé da frente', 'Mantenha a outra mão protegendo o rosto']
  },
  {
    id: 'uppercut',
    name: 'Uppercut (5)',
    description: 'Perfura a guarda por baixo. Ideal para curta distância.',
    level: 'Profissional',
    svgPath: 'M 50,90 L 50,20 M 50,20 L 45,30 M 50,20 L 55,30',
    tips: ['Inicie o movimento nas pernas', 'Mantenha o ângulo do cotovelo compacto', 'Foque no queixo ou plexo solar']
  }
];

export const COMBOS: Combo[] = [
  {
    id: '1-2',
    name: 'O Clássico (1-2)',
    sequence: ['Jab', 'Cross'],
    description: 'A combinação fundamental. O Jab abre a guarda, o Direto finaliza.',
    level: 'Básico'
  },
  {
    id: '1-2-3',
    name: 'Trindade do Boxe',
    sequence: ['Jab', 'Cross', 'Hook'],
    description: 'Ataque em três eixos. Reto, Reto e Circular.',
    level: 'Intermediário'
  },
  {
    id: '1-1-2',
    name: 'Double Jab Cross',
    sequence: ['Jab', 'Jab', 'Cross'],
    description: 'Excelente para quebrar o ritmo defensivo do oponente.',
    level: 'Básico'
  }
];

export const LESSONS: Lesson[] = [
  {
    id: 'stance',
    title: 'Postura e Equilíbrio (A Base)',
    duration: '15 min',
    type: 'técnica',
    description: 'Aprenda a se posicionar como um lutador profissional.',
    sections: [
      {
        title: 'A Postura Correta',
        content: 'No boxe ortodoxo (destros), o pé esquerdo fica à frente e o direito atrás, inclinados a 45 graus. Os pés devem estar na largura dos ombros para garantir estabilidade lateral e frontal. Os joelhos devem estar levemente flexionados, nunca esticados, funcionando como molas para movimentação rápida.'
      },
      {
        title: 'Distribuição de Peso',
        content: 'Mantenha seu peso distribuído 50/50 entre as pernas. Se inclinar demais para frente, fica vulnerável a uppercuts; se inclinar demais para trás, perde o alcance e o poder de ataque. O centro de gravidade deve ser baixo e estável.'
      },
      {
        title: 'Posicionamento das Mãos',
        content: 'Cotovelos para dentro protegendo as costelas. A mão de trás colada na bochecha/queixo. A mão da frente levemente estendida, protegendo a visão do oponente e pronta para o Jab.'
      }
    ]
  },
  {
    id: 'footwork',
    title: 'Footwork: A Arte de se Mover',
    duration: '20 min',
    type: 'técnica',
    description: 'O boxe começa nos pés. Mova-se sem perder o equilíbrio.',
    sections: [
      {
        title: 'Step and Slide',
        content: 'A regra de ouro: o pé que está na direção do movimento se move primeiro. Para ir à frente, pé frontal primeiro. Para trás, pé de trás primeiro. Nunca cruze as pernas, pois isso anula seu equilíbrio instantaneamente.'
      },
      {
        title: 'Pivoting',
        content: 'O pivot permite mudar o ângulo de ataque sem mover todo o corpo. Imagine que o pé da frente está pregado no chão e você gira seu corpo sobre ele, movendo apenas o pé de trás para criar novos ângulos (esquiva e contra-ataque).'
      }
    ]
  },
  {
    id: 'defense',
    title: 'Defesa e Contra-Ataque',
    duration: '25 min',
    type: 'combate',
    description: 'Aprenda a não ser atingido e responder com precisão.',
    sections: [
      {
        title: 'Esquivas (Slip e Roll)',
        content: 'Slipping é o movimento lateral da cabeça para deixar o soco passar por cima do ombro. Rolling é o movimento em "U" para passar por baixo de ganchos e cruzados. Mantenha os olhos sempre no oponente durante o movimento.'
      },
      {
        title: 'Bloqueios e Parries',
        content: 'O bloqueio usa os antebraços para absorver o impacto. O "Parry" usa a palma da mão para desviar levemente o soco do oponente, criando uma abertura imediata para o seu contra-ataque.'
      }
    ]
  },
  {
    id: 'weightloss',
    title: 'Condicionamento de Elite',
    duration: '30 min',
    type: 'físico',
    description: 'Como o boxe transforma seu corpo e queima gordura.',
    sections: [
      {
        title: 'Treino Intervalado (HIIT)',
        content: 'O boxe é inerentemente intervalado. Rounds de 3 minutos de alta intensidade seguidos de 1 minuto de descanso. Isso cria um efeito "afterburn" (EPOC) onde seu corpo continua queimando calorias horas após o treino.'
      },
      {
        title: 'O Poder da Corda',
        content: 'Pular corda desenvolve coordenação, agilidade nos pés e resistência cardiovascular. É o exercício número 1 para lutadores profissionais.'
      }
    ]
  }
];

export const LEVELS = [
  { name: 'Básico', color: '#34c759' },
  { name: 'Intermediário', color: '#ff9500' },
  { name: 'Profissional', color: '#ff3b30' }
];
