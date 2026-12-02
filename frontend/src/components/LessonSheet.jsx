import { useEffect } from 'react';
import Sparkline from './Sparkline.jsx';
<<<<<<< HEAD
import RepeatOptions from './RepeatOptions.jsx';
=======
import RepeatList from './RepeatList.jsx';
>>>>>>> 48e7859 (OO)
import { LEVELS, CERT } from '../engine/mastery.js';
import { EXPLAIN_LEVELS } from '../engine/formats.js';

const COUNTS = [3, 5, 10];
const STRATEGIES = [
  ['weighted', 'Pondéré'],
  ['random', 'Aléatoire'],
  ['unseen', 'Jamais vues'],
  ['progressive', 'Croissante'],
];
const MODES = [
  ['skill', 'Normal'],
  ['reprise', 'Mes erreurs'],
  ['repeat', 'Répétition'],
];
const STATUS_LABEL = { locked: 'Verrouillée', acquired: 'Certifiée', available: 'En cours', soon: 'Bientôt' };

/** Fiche d'une compétence : maîtrise, théorie / pratique, confiance, certification, réglages. */
export default function LessonSheet({
  skill, subjectName, status, stats, prereqs, config, setConfig, guided, questions = [], onClose, onStart, onAction,
}) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

<<<<<<< HEAD
  const { mastery, theory, practice, hasPractice, events, confidence, confidenceLabel, certified, goodDays, gap, level, history, qCount, paused, staleDays, risk, trend, masteredCount } = stats;
=======
  const { mastery, theory, practice, hasPractice, events, confidence, confidenceLabel, certified, goodDays, gap, level, history, qCount, paused, staleDays, risk, trend, masteredCount, qPct } = stats;
>>>>>>> 48e7859 (OO)
  const locked = status === 'locked';
  const empty = qCount === 0;
  const repeat = config.mode === 'repeat';
  const label = locked ? 'Verrouillée' : empty ? 'Bientôt disponible' : events > 0 ? 'Continuer' : 'Commencer';
  // Le nombre demandé est toujours compris entre 1 et le total de questions de la compétence.
  const clampCount = (n) => Math.max(1, Math.min(qCount || 1, n));
  const startWith = (cfg) => onStart(skill, { ...cfg, count: clampCount(cfg.count) });
  // Répétition : questions choisies une à une, chacune avec son format.
  const launchPicks = (picks) => onStart(skill, { ...config, mode: 'repeat', picks, count: picks.length });
  const launchOne = (q, format) => onStart(skill, { ...config, mode: 'repeat', picks: [{ id: q.id, format }], count: 1 });

  const diff = theory - practice;
  const insight =
    !hasPractice ? 'Pas encore dâ€™exercice pratique pour cette compétence.'
    : events === 0 ? 'Commence pour comparer ta théorie et ta pratique.'
    : diff >= 20 ? 'Tu retiens la théorie mais tu lâ€™appliques moins bien : fais les exercices pratiques.'
    : diff <= -20 ? 'Tu réussis la pratique sans toujours retenir la théorie : relis les définitions.'
    : 'Théorie et pratique sont au même niveau.';

  const reqs = [
<<<<<<< HEAD
    { ok: mastery >= CERT.mastery, text: `toutes les questions à ${CERT.mastery} % (${masteredCount}/${qCount})` },
=======
    { ok: mastery >= CERT.mastery, text: `toutes les questions à ${CERT.mastery} % (${masteredCount ?? 0}/${qCount})` },
>>>>>>> 48e7859 (OO)
    { ok: goodDays >= CERT.goodDays, text: `réussites sur ${CERT.goodDays} jours différents (${Math.min(goodDays, CERT.goodDays)}/${CERT.goodDays})` },
    ...(hasPractice ? [{ ok: practice >= CERT.practice, text: `pratique â‰¥ ${CERT.practice} %` }] : []),
  ];

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="sheet"
        style={{ '--c': skill.color }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        onClick={(e) => e.stopPropagation()}
      >
<<<<<<< HEAD
        <button className="close" onClick={onClose} aria-label="Fermer">âœ•</button>
=======
        <button className="close" onClick={onClose} aria-label="Fermer"><span className="cross" aria-hidden="true" /></button>
>>>>>>> 48e7859 (OO)
        <span className={`badge ${status}`}>{STATUS_LABEL[status]}</span>
        <span className="eyebrow">{subjectName}</span>
        <h3 id="sheet-title">{skill.name}</h3>
        <p className="desc">{skill.description}</p>
        <p className="meta">{qCount} question{qCount > 1 ? 's' : ''} dans la banque · {events} réponse{events > 1 ? 's' : ''}</p>

        <div className="mastery-head">
          <span>Maîtrise · {level.name}</span>
          <b>{mastery} %</b>
        </div>
        <p className="meta">{masteredCount} / {qCount} questions maîtrisées à 100 %</p>
        <div className="mastery-bar">
          <div style={{ width: `${mastery}%` }} />
        </div>
        <p className="meta">{masteredCount ?? 0} / {qCount} questions maîtrisées à 100 %</p>
        <ol className="levels">
          {LEVELS.map((l) => (
            <li key={l.name} className={LEVELS.indexOf(l) <= LEVELS.indexOf(level) ? 'reached' : ''}>{l.name}</li>
          ))}
        </ol>

        <div className="compare">
          <div><span>Théorie</span><b>{events ? `${theory} %` : 'â€”'}</b></div>
          <div><span>Pratique</span><b>{hasPractice && events ? `${practice} %` : 'â€”'}</b></div>
          <div><span>Confiance</span><b>{confidenceLabel} · {confidence} %</b></div>
          <div><span>Fraîcheur</span><b>{staleDays === null ? 'â€”' : staleDays === 0 ? 'aujourdâ€™hui' : `${staleDays} j`}</b></div>
          <div><span>Risque dâ€™oubli</span><b>{risk ?? 'â€”'}</b></div>
        </div>
        <p className="insight">{insight}</p>
        {trend === 'stagnant' && <p className="insight">Ta maîtrise stagne : varie les types dâ€™exercices ou relis le cours.</p>}
        {trend === 'fast' && <p className="insight">Acquise en moins de 3 jours : revois-la bientôt pour quâ€™elle reste solide.</p>}

        {gap && (
          <p className="gap-note">
            Lacune détectée : reprends les questions ratées avec le mode « Mes erreurs ».
          </p>
        )}

        <h4>{certified ? 'Certification' : 'Pour être certifiée'}</h4>
        {certified ? (
<<<<<<< HEAD
          <p className="cert-ok">âœ“ Certifiée le {new Date(certified).toLocaleDateString('fr-FR')}</p>
        ) : (
          <ul className="cert-req">
            {reqs.map((r) => (
              <li key={r.text} className={r.ok ? 'ok' : ''}><span>{r.ok ? 'âœ“' : 'â—‹'}</span>{r.text}</li>
=======
          <p className="cert-ok"><span className="mark on" aria-hidden="true" /> Certifiée le {new Date(certified).toLocaleDateString('fr-FR')}</p>
        ) : (
          <ul className="cert-req">
            {reqs.map((r) => (
              <li key={r.text} className={r.ok ? 'ok' : ''}><span className={`mark ${r.ok ? 'on' : ''}`} aria-hidden="true" />{r.text}</li>
>>>>>>> 48e7859 (OO)
            ))}
          </ul>
        )}

        <h4>Évolution</h4>
        <Sparkline points={history} />

        {prereqs.length > 0 && (
          <>
            <h4>Prérequis{!guided && ' (conseillés)'}</h4>
            <ul className="prereqs">
              {prereqs.map((p) => (
                <li key={p.id} className={p.soon ? 'soon' : p.ok ? 'ok' : 'todo'}>
<<<<<<< HEAD
                  <span>{p.soon ? 'â€¦' : p.ok ? 'âœ“' : 'â—‹'}</span>
=======
                  <span className={`mark ${p.ok ? 'on' : ''}`} aria-hidden="true" />
>>>>>>> 48e7859 (OO)
                  {p.name}{p.soon && <em> (bientôt)</em>}
                </li>
              ))}
            </ul>
          </>
        )}

        {!locked && !empty && (
          <div className="cfg">
<<<<<<< HEAD
            <div className="cfg-group">
              <span>Questions</span>
              {COUNTS.filter((n) => n < qCount).map((n) => (
                <button key={n} className={`pill ${config.count === n ? 'on' : ''}`} onClick={() => setConfig({ ...config, count: n })}>
                  {n}
                </button>
              ))}
              <button
                className={`pill ${config.count >= qCount ? 'on' : ''}`}
                onClick={() => setConfig({ ...config, count: qCount })}
              >
                Toutes ({qCount})
              </button>
              <label className="count-custom">
                Autre
                <input
                  type="number"
                  min={1}
                  max={qCount}
                  value={Math.min(config.count, qCount)}
                  aria-label={`Nombre de questions, entre 1 et ${qCount}`}
                  onChange={(e) => {
                    const n = parseInt(e.target.value, 10);
                    if (!Number.isNaN(n)) setConfig({ ...config, count: clampCount(n) });
                  }}
                />
              </label>
            </div>
            <RepeatOptions value={config} onChange={setConfig} />
            {!config.repeat && (
              <div className="cfg-group">
                <span>Ordre</span>
                {STRATEGIES.map(([id, text]) => (
                  <button key={id} className={`pill ${config.strategy === id ? 'on' : ''}`} onClick={() => setConfig({ ...config, strategy: id })}>
                    {text}
                  </button>
                ))}
              </div>
=======
            {!repeat && (
              <>
                <div className="cfg-group">
                  <span>Questions</span>
                  {COUNTS.filter((n) => n < qCount).map((n) => (
                    <button key={n} className={`pill ${config.count === n ? 'on' : ''}`} onClick={() => setConfig({ ...config, count: n })}>
                      {n}
                    </button>
                  ))}
                  <button
                    className={`pill ${config.count >= qCount ? 'on' : ''}`}
                    onClick={() => setConfig({ ...config, count: qCount })}
                  >
                    Toutes ({qCount})
                  </button>
                  <label className="count-custom">
                    Autre
                    <input
                      type="number"
                      min={1}
                      max={qCount}
                      value={Math.min(config.count, qCount)}
                      aria-label={`Nombre de questions, entre 1 et ${qCount}`}
                      onChange={(e) => {
                        const n = parseInt(e.target.value, 10);
                        if (!Number.isNaN(n)) setConfig({ ...config, count: clampCount(n) });
                      }}
                    />
                  </label>
                </div>
                <div className="cfg-group">
                  <span>Ordre</span>
                  {STRATEGIES.map(([id, text]) => (
                    <button key={id} className={`pill ${config.strategy === id ? 'on' : ''}`} onClick={() => setConfig({ ...config, strategy: id })}>
                      {text}
                    </button>
                  ))}
                </div>
              </>
>>>>>>> 48e7859 (OO)
            )}
            <div className="cfg-group">
              <span>Mode</span>
              {MODES.map(([id, text]) => (
                <button key={id} className={`pill ${config.mode === id ? 'on' : ''}`} onClick={() => setConfig({ ...config, mode: id })}>
                  {text}
                </button>
              ))}
            </div>
            {!repeat && (
              <div className="cfg-group">
                <span>Explication</span>
                {EXPLAIN_LEVELS.map(([id, text]) => (
                  <button key={id} className={`pill ${config.explain === id ? 'on' : ''}`} onClick={() => setConfig({ ...config, explain: id })}>
                    {text}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {repeat && !locked && !empty && (
          <RepeatList questions={questions} pcts={qPct ?? {}} onLaunch={launchPicks} onLaunchOne={launchOne} />
        )}

        {!repeat && (
          <button className="btn btn-primary btn-block" disabled={locked || empty || paused} onClick={() => startWith(config)}>
            {label}
          </button>
        )}
        {!locked && !empty && !certified && !repeat && (
          <button className="pill" disabled={paused} onClick={() => onStart(skill, { ...config, exam: true, count: 10, minutes: 15 })}>
            Examen blanc (10 questions, 15 min, sans aide)
          </button>
        )}
        {!empty && (
          <div className="skill-actions">
            <button className="pill" onClick={() => onAction('pause')}>{paused ? 'Reprendre' : 'Mettre en pause'}</button>
            {!certified && <button className="pill" onClick={() => onAction('acquire')}>Marquer comme acquise</button>}
            <button className="pill" onClick={() => onAction('reset')}>Réinitialiser</button>
          </div>
        )}
      </div>
    </div>
  );
}