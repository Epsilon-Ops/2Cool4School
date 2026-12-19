import Icon from './Icon.jsx';
import ProgressBar from './ProgressBar.jsx';
import { gemStyle, paletteOf } from '../theme/palette.js';
import { KIND_LABEL } from '../utils/labels.js';

export default function PageHeader({ node, kind, crumbs, progress, children }) {
  const label = kind ?? KIND_LABEL[node.kind];
  return (
    <header className="page-hero enter" style={gemStyle(paletteOf(node.color))}>
      <div className="gem-icon-lg">
        <span className="icon-bounce">
          <Icon name={node.icon ?? 'sparkle'} size={40} />
        </span>
      </div>
      <div className="page-hero-body">
        {crumbs}
        {label && (
          <div>
            <span className="pill">{label}</span>
          </div>
        )}
        <h1>{node.title}</h1>
        {node.desc && <p className="lead">{node.desc}</p>}
        {progress !== undefined && (
          <div className="page-progress">
            <ProgressBar label="Progression" value={progress} color={node.color ?? 'vert'} />
          </div>
        )}
        {children}
      </div>
    </header>
  );
}
