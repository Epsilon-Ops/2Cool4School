import { useId, useState } from 'react';
import Button from '../Button.jsx';
import Latex from '../Latex.jsx';
import { checkAnswer } from '../../utils/ipv4.js';
import { burstAt } from '../../fx/burst.js';
import { PALETTE } from '../../theme/palette.js';

export default function Ipv4NetworkQuestion({ instance, onSolved }) {
  const inputId = useId();
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const solved = status === 'ok';

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!answer.trim()) {
      setStatus('empty');
      return;
    }
    setAttempts((a) => a + 1);
    if (checkAnswer(answer, instance)) {
      setStatus('ok');
      burstAt(event.currentTarget.querySelector('[type="submit"]'), PALETTE.vert.base, 70);
      onSolved();
    } else {
      setStatus('ko');
    }
  };

  return (
    <>
      <h2 className="question-title">Identifier le réseau</h2>
      <p>Une machine possède l’adresse suivante :</p>
      <Latex display>{`\\text{Adresse IP : }\\text{${instance.ip}}`}</Latex>
      <Latex display>{`\\text{Masque : }\\text{${instance.mask}}\\quad(\\mathrm{/}${instance.prefix})`}</Latex>
      <p>Quelle est l’adresse réseau ?</p>

      <form className="exo-form" onSubmit={handleSubmit}>
        <label htmlFor={inputId} className="field-label">
          Saisir l’adresse réseau
        </label>
        <div className="field">
          <input
            id={inputId}
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="ex. 192.168.10.0"
            autoComplete="off"
            inputMode="decimal"
            disabled={solved}
          />
        </div>
        <div className="actions">
          <Button type="submit" color="vert" disabled={solved}>
            Vérifier ma réponse
          </Button>
          <Button type="button" variant="ghost" aria-expanded={showHint} onClick={() => setShowHint((s) => !s)}>
            Afficher un indice
          </Button>
        </div>
      </form>

      <p key={`${status}-${attempts}`} className={`feedback ${status ?? ''}`} role="status" aria-live="polite">
        {status === 'ok' && 'Bravo, c’est correct !'}
        {status === 'ko' && 'Pas tout à fait : applique le masque bit à bit.'}
        {status === 'empty' && 'Saisis une adresse avant de vérifier.'}
      </p>

      {showHint && (
        <div className="hint enter" style={{ '--c': PALETTE.bleu.base }}>
          <p>Le réseau s’obtient avec un ET logique bit à bit entre l’adresse et le masque.</p>
          <Latex>{`\\text{${instance.ip}} \\land \\text{${instance.mask}}`}</Latex>
        </div>
      )}
      <p className="streak">Tentatives : {attempts}</p>
    </>
  );
}
