import { ICONS } from '../icons/index.js';

export default function Icon({ name, size = 24, className = '', style }) {
  if (import.meta.env.DEV && !ICONS[name]) {
    console.warn(`[icône] « ${name} » n’existe pas dans src/icons (icône de secours affichée)`);
  }
  const shapes = ICONS[name] ?? ICONS.sparkle;
  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      {shapes.map(([Tag, attrs], i) => (
        <Tag key={i} {...attrs} />
      ))}
    </svg>
  );
}
