// Correspondance type de question → composant d'affichage, et construction de l'énoncé.
import Ipv4NetworkQuestion from './Ipv4NetworkQuestion.jsx';
import QcmQuestion from './QcmQuestion.jsx';
import { generateNetworkExercise } from '../../utils/ipv4.js';

export const QUESTION_VIEWS = {
  'ipv4-network': Ipv4NetworkQuestion,
  qcm: QcmQuestion,
};

const shuffledOrder = (n) => {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
};

// Crée une instance aléatoire à partir de la définition écrite dans les données.
export function buildQuestion(def) {
  switch (def.type) {
    case 'ipv4-network':
      return { ...def, ...generateNetworkExercise() };
    case 'qcm': {
      const order = shuffledOrder(def.choices.length);
      return {
        ...def,
        choices: order.map((i) => def.choices[i]),
        answer: order.indexOf(def.answer),
      };
    }
    default:
      return { ...def };
  }
}
