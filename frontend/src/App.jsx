import { lazy, Suspense } from 'react';
import Rail from './components/Rail.jsx';
import Loader from './components/Loader.jsx';
import Placeholder from './components/Placeholder.jsx';
import ParticleLayer from './components/ParticleLayer.jsx';
import useHashRoute from './hooks/useHashRoute.js';
import { SECTIONS } from './data/sections.js';

// Chaque page est un chunk séparé, téléchargé seulement à la demande.
const Home = lazy(() => import('./pages/Home.jsx'));
const Explorer = lazy(() => import('./pages/Explorer.jsx'));
const Competence = lazy(() => import('./pages/Competence.jsx'));
const Exercise = lazy(() => import('./pages/Exercise.jsx'));
const Section = lazy(() => import('./pages/Section.jsx'));

export default function App() {
  const [root, ...rest] = useHashRoute();
  const path = [root ?? 'accueil', ...rest].join('/');

  let page;
  if (root === undefined) page = <Home />;
  else if (root === 'explorer') page = <Explorer segments={rest} />;
  else if (root === 'competence') page = <Competence id={rest[0]} />;
  else if (root === 'apprendre') page = <Exercise competenceId={rest[0]} blockId={rest[1]} />;
  else if (SECTIONS.some((s) => s.id === root)) page = <Section id={root} />;
  else
    page = (
      <Placeholder title="Page introuvable" icon="lightbulb" color="rouge">
        Cette adresse ne correspond à aucune page pour le moment.
      </Placeholder>
    );

  return (
    <div className="layout">
      <Rail active={root ?? 'accueil'} />
      <main id="contenu" tabIndex={-1}>
        <Suspense fallback={<Loader />}>
          <div key={path} className="page-enter">
            {page}
          </div>
        </Suspense>
      </main>
      <ParticleLayer />
    </div>
  );
}
