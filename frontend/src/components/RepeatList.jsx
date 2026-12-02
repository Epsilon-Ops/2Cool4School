import { useMemo, useState } from 'react';
import MathText from './MathText.jsx';
import { availableFormats, FORMAT_LABELS } from '../engine/formats.js';

/**
 * Mode répétition : liste des questions de la compétence. L'élève choisit les questions
 * et le format de chacune (ou « Aléatoire »), puis lance la répétition ou une question seule.
 * `pcts` : maîtrise de chaque question en pourcentage, { [id]: nombre }.
 */
export default function RepeatList({ questions, pcts, onLaunch, onLaunchOne }) {
  const rows = useMemo(
    () =>
      questions
        .map((q) => ({ q, formats: availableFormats(q), pct: pcts[q.id] ?? 0 }))
        .filter((r) => r.formats.length > 0)
        .sort((a, b) => a.pct - b.pct), // les moins maîtrisées en tête
    [questions, pcts],
  );

  const [selected, setSelected] = useState(() => new Set());
  const [formats, setFormats] = useState({}); // { [id]: format | '' }

  const toggle = (id) =>
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const setAll = (on) => setSelected(on ? new Set(rows.map((r) => r.q.id)) : new Set());

  // Applique un format aux questions sélectionnées qui le proposent ; les autres restent en « Aléatoire ».
  const applyFormat = (format) =>
    setFormats((f) => {
      const next = { ...f };
      rows.forEach((r) => {
        if (selected.has(r.q.id)) next[r.q.id] = r.formats.includes(format) ? format : '';
      });
      return next;
    });

  const picks = rows
    .filter((r) => selected.has(r.q.id))
    .map((r) => ({ id: r.q.id, format: formats[r.q.id] || null }));

  const allFormats = [...new Set(rows.flatMap((r) => r.formats))];

  if (rows.length === 0) {
    return <p className="muted">Aucune question avec un format d’exercice pour cette compétence.</p>;
  }

  return (
    <div className="repeat">
      <div className="repeat-tools">
        <button className="pill" onClick={() => setAll(true)}>Tout sélectionner</button>
        <button className="pill" onClick={() => setAll(false)}>Aucune</button>
        <label className="repeat-bulk">
          Format pour la sélection
          <select aria-label="Format pour la sélection" value="" onChange={(e) => e.target.value && applyFormat(e.target.value)} disabled={!picks.length}>
            <option value="">Choisir…</option>
            <option value="__random">Aléatoire</option>
            {allFormats.map((f) => (
              <option key={f} value={f}>{FORMAT_LABELS[f]}</option>
            ))}
          </select>
        </label>
      </div>

      <ul className="repeat-list">
        {rows.map(({ q, formats: fs, pct }) => {
          const on = selected.has(q.id);
          const value = formats[q.id] ?? '';
          return (
            <li key={q.id} className={`repeat-row ${on ? 'on' : ''}`}>
              <input
                type="checkbox"
                checked={on}
                onChange={() => toggle(q.id)}
                aria-label={`Sélectionner la question`}
              />
              <div className="repeat-main">
                <span className="repeat-text"><MathText text={q.prompt ?? q.template?.prompt ?? ''} /></span>
                <span className="repeat-meta">
                  <span className="mini-bar"><i style={{ width: `${pct}%` }} /></span>
                  <b>{pct} %</b>
                </span>
              </div>
              <select
                aria-label="Format de cet exercice"
                value={value}
                onChange={(e) => setFormats((f) => ({ ...f, [q.id]: e.target.value }))}
              >
                <option value="">Aléatoire</option>
                {fs.map((f) => (
                  <option key={f} value={f}>{FORMAT_LABELS[f]}</option>
                ))}
              </select>
              <button className="pill" onClick={() => onLaunchOne(q, value || null)}>S’exercer</button>
            </li>
          );
        })}
      </ul>

      <button
        className="btn btn-primary btn-block"
        disabled={!picks.length}
        onClick={() => onLaunch(picks)}
      >
        Répéter {picks.length} question{picks.length > 1 ? 's' : ''}
      </button>
    </div>
  );
}
