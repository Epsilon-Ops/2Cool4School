import Icon from './Icon.jsx';
import { NAV } from '../data/sections.js';
import { gemStyle, paletteOf } from '../theme/palette.js';

export default function Rail({ active }) {
  return (
    <nav className="rail" aria-label="Navigation principale">
      <div className="logo" aria-hidden="true">
        <span className="logo-gem" />
      </div>
      {NAV.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className="rail-link"
          style={gemStyle(paletteOf(item.color))}
          aria-current={active === item.id ? 'page' : undefined}
        >
          <span className="rail-badge">
            <Icon name={item.icon} size={26} className="icon-bounce" />
          </span>
          <span>{item.short ?? item.title}</span>
        </a>
      ))}
    </nav>
  );
}
