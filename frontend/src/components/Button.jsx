import { gemStyle, paletteOf } from '../theme/palette.js';
import { burstFromEvent } from '../fx/burst.js';

// Bouton style « pastille 3D ». Penser à type="button" pour les boutons hors formulaire.
export default function Button({ as: Tag = 'button', color = 'vert', variant = 'solid', className = '', onClick, children, ...rest }) {
  const palette = paletteOf(color);
  const handleClick = (e) => {
    if (variant === 'solid') burstFromEvent(e, palette.base, 10);
    onClick?.(e);
  };
  return (
    <Tag
      className={`btn btn--${variant} ${className}`.trim()}
      style={gemStyle(palette)}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </Tag>
  );
}
