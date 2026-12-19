import { domains } from '../content/index.js';
import Gem from '../components/Gem.jsx';
import Icon from '../components/Icon.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { findPath, hrefFor } from '../utils/catalog.js';
import { progressOf, formatPct } from '../utils/progress.js';
import { EXPLORE_HEADING } from '../utils/labels.js';

const FLOATING = ['sparkle', 'bolt', 'star'];

export default function Home() {
  const resumeTrail = findPath((n) => n.id === 'configurer-ipv4');
  const resume = resumeTrail?.at(-1);

  return (
    <>
      <section className="hero enter">
        <div>
          <p className="kicker">Bonjour !</p>
          <h1>Que souhaites-tu explorer ?</h1>
          <p className="lead">Choisis un domaine ou reprends là où tu t’es arrêté.</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          {FLOATING.map((name, i) => (
            <span key={name} className="chip">
              <Icon name={name} size={30} className="icon-bounce" />
            </span>
          ))}
        </div>
      </section>

      {resume && (
        <>
          <h2>Reprendre mon apprentissage</h2>
          <Gem as="a" href={hrefFor(resumeTrail)} color={resume.color} className="resume enter">
            <div className="gem-inner">
              <span className="gem-icon">
                <Icon name="network" size={30} className="icon-bounce" />
              </span>
              <span className="gem-body" style={{ width: '100%' }}>
                <span className="gem-title">{resume.title}</span>
                <span className="gem-desc">Adressage IPv4 · Calcul des sous-réseaux</span>
                <ProgressBar label="Avancement" value={progressOf(resume)} color={resume.color} />
              </span>
            </div>
          </Gem>
        </>
      )}

      <h2>{EXPLORE_HEADING.domaine}</h2>
      <ul className="grid">
        {domains.map((d, i) => (
          <li key={d.id} className="enter" style={{ '--d': `${i * 80}ms` }}>
            <Gem as="a" href={hrefFor([d])} color={d.color}>
              <div className="gem-inner">
                <span className="gem-icon">
                  <Icon name={d.icon} size={28} className="icon-bounce" />
                </span>
                <span className="gem-body">
                  <span className="gem-title">{d.title}</span>
                  <span className="gem-desc">{d.desc}</span>
                  <span className="pct-chip">{formatPct(progressOf(d))}</span>
                </span>
              </div>
            </Gem>
          </li>
        ))}
      </ul>

      <h2>À travailler prochainement</h2>
      <article className="node-card" style={{ '--c': '#ff9600' }}>
        <h3>Adapter un plan d’adressage</h3>
        <p>Une difficulté a été détectée sur les problèmes à contraintes multiples.</p>
      </article>

      <h2>Mes dernières réalisations</h2>
      <Placeholder title="Mes dernières réalisations" icon="trophy" color="jaune">
        Tes premières réussites apparaîtront ici.
      </Placeholder>
    </>
  );
}
