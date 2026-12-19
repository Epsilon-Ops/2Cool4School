export default function Crumbs({ items }) {
  return (
    <nav aria-label="Fil d’Ariane" className="crumbs">
      <ol>
        {items.map((item, i) => (
          <li key={i}>
            {item.href ? <a href={item.href}>{item.label}</a> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
