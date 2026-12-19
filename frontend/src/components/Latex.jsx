import { useEffect, useState } from 'react';

// KaTeX est importé à la demande, au premier rendu d'une formule.
// Prérequis : `npm install katex` dans le dossier du projet (frontend/).
let katexPromise;
function loadKatex() {
  if (!katexPromise) {
    katexPromise = Promise.all([import('katex'), import('katex/dist/katex.min.css')]).then(
      ([mod]) => mod.default
    );
  }
  return katexPromise;
}

export default function Latex({ children, display = false }) {
  const [html, setHtml] = useState(null);

  useEffect(() => {
    let alive = true;
    loadKatex().then((katex) => {
      if (!alive) return;
      setHtml(
        katex.renderToString(String(children), {
          displayMode: display,
          throwOnError: false,
        })
      );
    });
    return () => {
      alive = false;
    };
  }, [children, display]);

  const Tag = display ? 'div' : 'span';
  const className = display ? 'latex latex-display' : 'latex';

  if (html === null) {
    return <Tag className={`${className} latex-fallback`}>{children}</Tag>;
  }
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
