import { walkPath, hrefFor, competenceHref } from '../utils/catalog.js';
import Crumbs from '../components/Crumbs.jsx';
import ExercisePlayer from '../components/ExercisePlayer.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { progressOf } from '../utils/progress.js';

export default function Exercise({ segments }) {
  // URL : #/apprendre/<chemin complet de la compétence>/<id du bloc>
  const walk = walkPath(segments);
  if (!walk || !walk.trail.at(-1)?.competence || walk.rest.length !== 1) {
    return (
      <Placeholder title="Bloc introuvable" icon="lightbulb" color="rouge">
        Retourne à la compétence pour choisir un bloc d’exercices.
      </Placeholder>
    );
  }

  const trail = walk.trail;
  const c = trail.at(-1);
  const block = c.exercises?.find((b) => b.id === walk.rest[0]);
  if (!block) {
    return (
      <Placeholder title="Bloc introuvable" icon="lightbulb" color="rouge">
        Ce bloc d’exercices n’existe pas pour cette compétence.
      </Placeholder>
    );
  }

  const crumbs = (
    <Crumbs
      items={[
        { label: 'Explorer', href: '#/explorer' },
        ...trail.map((n, i) => ({
          label: n.title,
          href: i < trail.length - 1 ? hrefFor(trail.slice(0, i + 1)) : competenceHref(trail),
        })),
        { label: block.title },
      ]}
    />
  );

  return (
    <>
      <PageHeader
        node={{ title: block.title, desc: `Exercices · ${c.title}`, icon: 'bolt', color: c.color }}
        kind="Exercice"
        crumbs={crumbs}
        progress={progressOf(c)}
      />
      <ExercisePlayer block={block} color={c.color ?? 'vert'} exitHref={competenceHref(trail)} />
    </>
  );
}
