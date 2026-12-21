import { domains } from '../content/index.js';
import Collapsible from '../components/Collapsible.jsx';
import Button from '../components/Button.jsx';
import ContentBlocks from '../components/ContentBlocks.jsx';
import Crumbs from '../components/Crumbs.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Placeholder from '../components/Placeholder.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import Competence from './Competence.jsx';
import { gemStyle, paletteOf } from '../theme/palette.js';
import { progressOf, formatPct } from '../utils/progress.js';
import { KIND_LABEL, NEXT_KIND, EXPLORE_HEADING } from '../utils/labels.js';
import { walkPath, hrefFor, competenceHref } from '../utils/catalog.js';

const DEV = import.meta.env.DEV;

export default function Explorer({ segments }) {
  const walk = walkPath(segments);
  if (!walk) {
    return (
      <Placeholder title="Élément introuvable" icon="lightbulb" color="rouge">
        Ce chemin ne correspond à aucun élément du catalogue.
      </Placeholder>
    );
  }

  const trail = walk.trail;
  const current = trail.at(-1);
  if (current?.competence) return <Competence segments={segments} />;

  const nextKind = NEXT_KIND[current?.kind ?? 'root'];
  const children = current ? current.children ?? [] : domains;
  const node = current ?? {
    title: 'Explorer',
    desc: 'Choisis un domaine pour commencer ton parcours.',
    icon: 'compass',
    color: 'vert',
  };
  const kindLabel = current ? KIND_LABEL[current.kind] : 'Exploration';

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
        kind={kindLabel + (DEV && current?.planned ? ' · prévu' : '')}
        crumbs={crumbs}
        progress={progressOf(current ?? { children: domains })}
      />

      {current?.content && <ContentBlocks content={current.content} />}

      <h2>{EXPLORE_HEADING[nextKind]}</h2>

      {children.length > 0 ? (
        <ul className="stack list-reset">
          {children.map((child, i) => {
            const childTrail = [...trail, child];
            return (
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
                  {DEV && child.planned && <span className="pill pill--planned">Prévu</span>}
                  <p>{child.desc}</p>
                  <ProgressBar label="Progression" value={progressOf(child)} color={child.color} />
                  <Button
                    as="a"
                    href={child.competence ? competenceHref(childTrail) : hrefFor(childTrail)}
                    color={child.color}
                  >
                    {child.competence ? 'Voir la compétence' : 'Explorer'}
                  </Button>
                </Collapsible>
              </li>
            );
          })}
        </ul>
      ) : (
        <Placeholder title={EXPLORE_HEADING[nextKind]} icon={node.icon} color={node.color}>
          {`Les éléments de « ${node.title} » arrivent bientôt.`}
        </Placeholder>
      )}
    </>
  );
}
