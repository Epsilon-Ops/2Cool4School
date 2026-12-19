import { domains } from '../content/index.js';
import Collapsible from '../components/Collapsible.jsx';
import Button from '../components/Button.jsx';
import ContentBlocks from '../components/ContentBlocks.jsx';
import Crumbs from '../components/Crumbs.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Placeholder from '../components/Placeholder.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { gemStyle, paletteOf } from '../theme/palette.js';
import { progressOf, formatPct } from '../utils/progress.js';
import { KIND_LABEL, NEXT_KIND, EXPLORE_HEADING } from '../utils/labels.js';
import { hrefFor } from '../utils/catalog.js';

// Renvoie la liste des nœuds traversés pour un chemin d'URL, ou null si le chemin est invalide.
function walk(segments) {
  const trail = [];
  let list = domains;
  for (const id of segments) {
    const node = list.find((n) => n.id === id);
    if (!node) return null;
    trail.push(node);
    list = node.children ?? [];
  }
  return trail;
}

export default function Explorer({ segments }) {
  const trail = walk(segments);
  if (!trail) {
    return (
      <Placeholder title="Élément introuvable" icon="lightbulb" color="rouge">
        Ce chemin ne correspond à aucun élément du catalogue.
      </Placeholder>
    );
  }

  const current = trail.at(-1);
  const nextKind = NEXT_KIND[current?.kind ?? 'root'];
  const children = current ? current.children ?? [] : domains;
  const node = current ?? {
    title: 'Explorer',
    desc: 'Choisis un domaine pour commencer ton parcours.',
    icon: 'compass',
    color: 'vert',
  };

  const crumbs = (
    <Crumbs
      items={[
        { label: 'Explorer', href: trail.length ? '#/explorer' : undefined },
        ...trail.map((n, i) => ({
          label: n.title,
          href: i < trail.length - 1 ? hrefFor(trail.slice(0, i + 1)) : undefined,
        })),
      ]}
    />
  );

  return (
    <>
      <PageHeader
        node={node}
        kind={current ? KIND_LABEL[current.kind] : 'Exploration'}
        crumbs={crumbs}
        progress={progressOf(current ?? { children: domains })}
      />

      {current?.content && <ContentBlocks content={current.content} />}

      <h2>{EXPLORE_HEADING[nextKind]}</h2>

      {children.length > 0 ? (
        <ul className="stack list-reset">
          {children.map((child, i) => (
            <li
              key={child.id}
              className="node-card enter"
              style={{ '--d': `${Math.min(i, 8) * 70}ms`, ...gemStyle(paletteOf(child.color)) }}
            >
              <Collapsible
                title={child.title}
                icon={child.icon}
                aside={<span className="pct-chip">{formatPct(progressOf(child))}</span>}
              >
                <span className="pill">{KIND_LABEL[child.kind]}</span>
                <p>{child.desc}</p>
                <ProgressBar label="Progression" value={progressOf(child)} color={child.color} />
                <Button
                  as="a"
                  href={child.competence ? `#/competence/${child.id}` : hrefFor([...trail, child])}
                  color={child.color}
                >
                  {child.competence ? 'Voir la compétence' : 'Explorer'}
                </Button>
              </Collapsible>
            </li>
          ))}
        </ul>
      ) : (
        <Placeholder title={EXPLORE_HEADING[nextKind]} icon={node.icon} color={node.color}>
          {`Les éléments de « ${node.title} » arrivent bientôt.`}
        </Placeholder>
      )}
    </>
  );
}
