import { FORMAT_LABELS } from '../engine/formats.js';

/**
 * Réglages par défaut d'une session : entraînement, ordre aléatoire, format tiré au sort.
 * - Entraînement : enchaînement aléatoire et adaptatif (comportement d'origine).
 * - Répétition : l'utilisateur choisit le format des exercices et l'ordre de passage.
 */
export const TRAINING = { repeat: false, format: null, order: 'shuffle' };

const SESSIONS = [
  [false, 'Entraînement'],
  [true, 'Répétition'],
];

const ORDERS = [
  ['shuffle', 'Aléatoire'],
  ['ordered', 'Dans lâ€™ordre du cours'],
  ['weakest', 'Les moins maîtrisées dâ€™abord'],
];

/** Choix du type de session. `value` = { repeat, format, order }, `onChange` reçoit le nouvel objet. */
export default function RepeatOptions({ value, onChange }) {
  const formats = Object.entries(FORMAT_LABELS);
  return (
    <>
      <div className="cfg-group">
        <span>Session</span>
        {SESSIONS.map(([id, text]) => (
          <button
            key={text}
            className={`pill ${value.repeat === id ? 'on' : ''}`}
            aria-pressed={value.repeat === id}
            onClick={() => onChange({ ...value, repeat: id })}
          >
            {text}
          </button>
        ))}
      </div>

      {value.repeat && (
        <>
          <div className="cfg-group">
            <span>Format</span>
            <button className={`pill ${!value.format ? 'on' : ''}`} onClick={() => onChange({ ...value, format: null })}>
              Aléatoire
            </button>
            {formats.map(([id, label]) => (
              <button
                key={id}
                className={`pill ${value.format === id ? 'on' : ''}`}
                onClick={() => onChange({ ...value, format: id })}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="cfg-group">
            <span>Ordre</span>
            {ORDERS.map(([id, text]) => (
              <button
                key={id}
                className={`pill ${value.order === id ? 'on' : ''}`}
                onClick={() => onChange({ ...value, order: id })}
              >
                {text}
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}