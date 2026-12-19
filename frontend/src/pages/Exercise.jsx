import { findPath, hrefFor } from '../utils/catalog.js';
import Crumbs from '../components/Crumbs.jsx';
import ExercisePlayer from '../components/ExercisePlayer.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { progressOf } from '../utils/progress.js';

export default function Exercise({ competenceId, blockId }) {
  const trail = findPath((n) => n.competence && n.id === competenceId);
  if (!trail) {
    return (
      <Placeholder title="Compétence introuvable" icon="lightbulb" color="rouge">
        Ce bloc d’exercices n’existe pas.
      </Placeholder>
    );
  }

  const c = trail.at(-1);
  const block = c.exercises?.find((b) => b.id === blockId);
  if (!block) {
    return (
      <Placeholder title="Bloc introuvable" icon="lightbulb" color="rouge">
        Retourne à la compétence pour choisir un bloc d’exercices.
      </Placeholder>
    );
  }

  const crumbs = (
    <Crumbs
      items={[
        { label: 'Explorer', href: '#/explorer' },
        ...trail.map((n, i) => ({ label: n.title, href: hrefFor(trail.slice(0, i + 1)) })),
        { label: 'Exercices', href: `#/competence/${c.id}` },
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
      <ExercisePlayer block={block} color={c.color ?? 'vert'} exitHref={`#/competence/${c.id}`} />
    </>
  );
}
