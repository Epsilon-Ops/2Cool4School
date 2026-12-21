import { walkPath, hrefFor, exerciseHref } from '../utils/catalog.js';
import Button from '../components/Button.jsx';
import ContentBlocks from '../components/ContentBlocks.jsx';
import Crumbs from '../components/Crumbs.jsx';
import Icon from '../components/Icon.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Placeholder from '../components/Placeholder.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { gemStyle, paletteOf } from '../theme/palette.js';
import { MASTERY_KEYS, progressOf } from '../utils/progress.js';

const LEVEL_LABELS = {
  comprehension: 'Compréhension',
  retention: 'Rétention',
  application: 'Application',
  transfert: 'Transfert',
  autonomie: 'Autonomie',
  expertise: 'Expertise',
};

export default function Competence({ segments }) {
  const walk = walkPath(segments);
  if (!walk || walk.rest.length || !walk.trail.at(-1)?.competence) {
    return (
      <Placeholder title="Compétence introuvable" icon="lightbulb" color="rouge">
        Vérifie le lien ou retourne à l’exploration.
      </Placeholder>
    );
  }

  const trail = walk.trail;
  const c = trail.at(-1);
  const color = c.color ?? 'vert';
  const crumbs = (
    <Crumbs
      items={[
        { label: 'Explorer', href: '#/explorer' },
        ...trail.map((n, i) => ({
          label: n.title,
          href: i < trail.length - 1 ? hrefFor(trail.slice(0, i + 1)) : undefined,
        })),
      ]}
    />
  );

  return (
    <>
      <PageHeader node={c} crumbs={crumbs} progress={progressOf(c)} />

      <section className="card-surface enter">
        <h2 style={{ marginTop: 0 }}>État de maîtrise</h2>
        {MASTERY_KEYS.map((key) => (
          <ProgressBar key={key} label={LEVEL_LABELS[key]} value={c.mastery?.[key] ?? 0} color={color} />
        ))}
      </section>

      {c.content?.length ? (
        <ContentBlocks content={c.content} />
      ) : (
        <Placeholder title="Cours" icon="book" color={color}>
          Le cours de cette compétence arrive bientôt.
        </Placeholder>
      )}

      <h2>Exercices</h2>
      {c.exercises?.length ? (
        <ul className="grid list-reset">
          {c.exercises.map((block, i) => (
            <li key={block.id} className="node-card enter" style={{ '--d': `${i * 80}ms`, ...gemStyle(paletteOf(color)) }}>
              <div className="block-card">
                <span className="gem-icon">
                  <Icon name="bolt" size={26} className="icon-bounce" />
                </span>
                <div>
                  <h3>{block.title}</h3>
                  <p>
                    {block.questions.length} question{block.questions.length > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <Button as="a" href={exerciseHref(trail, block.id)} color={color}>
                Commencer
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <Placeholder title="Exercices" icon="bolt" color={color}>
          Les exercices de cette compétence arrivent bientôt.
        </Placeholder>
      )}
    </>
  );
}
