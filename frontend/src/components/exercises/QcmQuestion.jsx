import { useState } from 'react';
import Button from '../Button.jsx';
import ContentBlocks from '../ContentBlocks.jsx';
import { burstAt } from '../../fx/burst.js';
import { PALETTE } from '../../theme/palette.js';

export default function QcmQuestion({ instance, onSolved }) {
  const [picked, setPicked] = useState(null);
  const [status, setStatus] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const solved = status === 'ok';

  const check = (event) => {
    setAttempts((a) => a + 1);
    if (picked === null) {
      setStatus('empty');
      return;
    }
    if (picked === instance.answer) {
      setStatus('ok');
      burstAt(event.currentTarget, PALETTE.vert.base, 60);
      onSolved();
    } else {
      setStatus('ko');
    }
  };

  return (
    <>
      <ContentBlocks content={instance.statement} />
      <div className="choices" role="group" aria-label="Réponses possibles">
        {instance.choices.map((choice, i) => (
          <Button
            key={i}
            type="button"
            variant="ghost"
            className={`choice ${picked === i ? 'is-picked' : ''}`}
            aria-pressed={picked === i}
            disabled={solved}
            onClick={() => {
              setPicked(i);
              setStatus(null);
            }}
          >
            <span className="choice-letter">{String.fromCharCode(65 + i)}</span>
            <span>{choice}</span>
          </Button>
        ))}
      </div>
      <div className="actions">
        <Button type="button" color="vert" disabled={solved} onClick={check}>
          Vérifier
        </Button>
      </div>
      <p key={`${status}-${attempts}`} className={`feedback ${status ?? ''}`} role="status" aria-live="polite">
        {status === 'ok' && 'Bonne réponse !'}
        {status === 'ko' && 'Ce n’est pas la bonne réponse, essaie encore.'}
        {status === 'empty' && 'Choisis une réponse avant de vérifier.'}
      </p>
      {solved && instance.explanation && <p className="explain enter">{instance.explanation}</p>}
    </>
  );
}
