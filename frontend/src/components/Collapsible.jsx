import Icon from './Icon.jsx';

// Pas d'ouverture par défaut : seul ce que l'utilisateur déplie s'ouvre.
export default function Collapsible({ title, icon, aside, children }) {
  return (
    <details className="collapsible">
      <summary>
        <Icon name="chevron" size={20} className="chev" />
        {icon && <Icon name={icon} size={24} className="collapsible-icon" />}
        <span className="collapsible-title">{title}</span>
        {aside && <span className="collapsible-aside">{aside}</span>}
      </summary>
      <div className="collapsible-body">{children}</div>
    </details>
  );
}
