import { gemStyle, paletteOf } from '../theme/palette.js';

// La barre se remplit par transform (scaleX) : animation GPU, sans reflow.
export default function ProgressBar({ label, value, color = 'vert' }) {
  const pct = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div className="progress" style={gemStyle(paletteOf(color))}>
      <div className="progress-head">
        <span>{label}</span>
        <span className="progress-value">{pct.toFixed(2)}%</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <div className="progress-fill" style={{ transform: `scaleX(${pct / 100})` }} />
      </div>
    </div>
  );
}
