import { useMemo, useState } from 'react';
import Button from './Button.jsx';
import ProgressBar from './ProgressBar.jsx';
import { QUESTION_VIEWS, buildQuestion } from './exercises/registry.js';

// Joue un bloc d'exercices. Une fois la question réussie :
//  - bloc à une question : « Autre énoncé » ;
//  - bloc à plusieurs questions : « Question suivante » (ou « Recommencer » à la dernière) ;
//  - dans tous les cas : « Quitter le bloc ».
export default function ExercisePlayer({ block, color = 'vert', exitHref }) {
  const questions = block.questions ?? [];
  const total = questions.length;
  const [index, setIndex] = useState(0);
  const [seed, setSeed] = useState(0);
  const [solved, setSolved] = useState(false);

  const def = questions[index];
  const instance = useMemo(() => (def ? buildQuestion(def) : null), [def, seed]);

  if (!def) return <p>Ce bloc ne contient aucune question.</p>;
  const View = QUESTION_VIEWS[def.type];
  if (!View) return <p>Type de question inconnu : {def.type}</p>;

  const single = total === 1;
  const isLast = index === total - 1;
  const value = ((index + (solved ? 1 : 0)) / total) * 100;

  const nextQuestion = () => {
    setIndex((i) => i + 1);
    setSeed((s) => s + 1);
    setSolved(false);
  };
  const newStatement = () => {
    setSeed((s) => s + 1);
    setSolved(false);
  };
  const restartBlock = () => {
    setIndex(0);
    setSeed((s) => s + 1);
    setSolved(false);
  };

  return (
    <section className="card-surface player enter" aria-label="Bloc d’exercices">
      <div className="player-head">
        <span className="pill">{single ? 'Question unique' : `Question ${index + 1} sur ${total}`}</span>
        <Button as="a" href={exitHref} variant="ghost">
          Quitter le bloc
        </Button>
      </div>
      <ProgressBar label="Avancement du bloc" value={value} color={color} />

      <div className="player-question">
        <View key={`${index}-${seed}`} instance={instance} onSolved={() => setSolved(true)} />
      </div>

      {solved && (
        <div className="player-next enter">
          <p className="feedback ok">Question terminée. Que veux-tu faire ?</p>
          <div className="actions">
            {single ? (
              <Button onClick={newStatement} color={color}>
                Autre énoncé
              </Button>
            ) : isLast ? (
              <Button onClick={restartBlock} color={color}>
                Recommencer le bloc
              </Button>
            ) : (
              <Button onClick={nextQuestion} color={color}>
                Question suivante
              </Button>
            )}
            <Button as="a" href={exitHref} variant="ghost">
              Quitter le bloc
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
