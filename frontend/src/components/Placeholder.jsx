import Icon from './Icon.jsx';
import { gemStyle, paletteOf } from '../theme/palette.js';

// Affiché tant qu'une page n'a pas de contenu. Dès qu'un `content` est ajouté dans les données,
// la page affiche le vrai contenu à la place (le HMR de Vite met tout à jour sans recharger).
export default function Placeholder({ title, icon = 'sparkle', color = 'vert', children }) {
  return (
    <section className="placeholder enter" style={gemStyle(paletteOf(color))} aria-label={`Contenu à venir : ${title}`}>
      <span className="placeholder-icon icon-bounce">
        <Icon name={icon} size={48} />
      </span>
      <h2>Contenu à venir</h2>
      <p>{children ?? `« ${title} » est prêt à recevoir son contenu.`}</p>
      {import.meta.env.DEV && (
        <p className="dev-hint">
          Ajoute un tableau <code>content</code> à cet élément dans <code>src/data</code> : la page se mettra à jour toute seule.
        </p>
      )}
    </section>
  );
}
