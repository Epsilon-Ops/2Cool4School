import { gemStyle, paletteOf } from '../theme/palette.js';
import { burstFromEvent } from '../fx/burst.js';

// Carte cliquable en diamant : facettes, reflet au survol, écrasement au clic.
export default function Gem({ as: Tag = 'div', color = 'vert', className = '', onClick, children, ...rest }) {
  const palette = paletteOf(color);
  const handleClick = (e) => {
    burstFromEvent(e, palette.base);
    onClick?.(e);
  };
  return (
    <Tag
      className={`gem ${className}`.trim()}
      style={gemStyle(palette)}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </Tag>
  );
}
