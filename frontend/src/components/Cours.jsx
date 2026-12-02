import { useMemo, useState } from 'react';
import { courses } from '../data/utils/courseLoader.js';
import MathText from './MathText.jsx';
import { noteKey, notionRead, sectionPct, coursePct, groupPct, courseMastered } from '../engine/courseProgress.js';
import { questionPct } from '../engine/mastery.js';
import Lens from './Lenses.jsx';
import RepeatOptions, { TRAINING } from './RepeatOptions.jsx';

/** Onglets de contenu rédigés par section (les trois premiers sont des outils, pas du contenu). */
const LENS_TABS = new Set(['summary', 'examples', 'visual', 'step_by_step', 'simplified', 'detailed', 'comparison', 'mnemonics', 'case_studies', 'teach_back', 'mistakes']);

import categories from '../data/utils/categories.json';

const CATEGORIES = categories.map((c) => [c.id, c.label]);

const TABS = [
  ['analogies', 'Analogies'],
  ['terms', 'Mots & formules'],
  ['practice', 'Sâ€™exercer'],
  ['summary', 'Résumé du cours'],
  ['examples', 'Exemples'],
  ['visual', 'Schémas'],
  ['step_by_step', 'Explication étape par étape'],
  ['simplified', 'Explication simplifiée'],
  ['detailed', 'Explication détaillée'],
  ['comparison', 'Comparaisons'],
  ['mnemonics', 'Moyens mnémotechniques'],
  ['case_studies', 'Études de cas'],
  ['teach_back', 'Reformuler avec ses mots'],
  ['mistakes', 'Erreurs fréquentes'],
];

/** Barre de progression avec pourcentage. */
function Bar({ pct }) {
  return (
    <span className="bar-wrap">
      <span className="bar"><span style={{ width: `${pct}%` }} /></span>
      <b className="pct">{pct} %</b>
    </span>
  );
}

/** Arbre catégorie â†’ matière â†’ chapitre â†’ cours. Seuls les cours avec du contenu sont listés. */
export function buildTree(subjects) {
  const ready = courses.filter((c) => c.sections?.length > 0);
  return CATEGORIES.map(([cat, label]) => ({
    cat,
    label,
    subjects: subjects
      .filter((s) => (s.category ?? 'scolaire') === cat)
      .map((sub) => {
        const own = ready.filter((c) => c.subject === sub.id);
        const byChapter = {};
        for (const c of own) {
          const key = c.chapter ?? 'Sans chapitre';
          (byChapter[key] ??= { title: key, order: c.chapterOrder ?? 99, courses: [] }).courses.push(c);
        }
        const chapters = Object.values(byChapter)
          .sort((a, b) => a.order - b.order)
          .map((ch) => ({ ...ch, courses: ch.courses.sort((a, b) => (a.order ?? 99) - (b.order ?? 99)) }));
        return { ...sub, chapters, courses: own };
      })
      .filter((s) => s.courses.length > 0),
  })).filter((c) => c.subjects.length > 0);
}

/** Paragraphe : les notions définies entre [[ ]] sont cliquables ; les autres restent du texte. */
function Body({ text, terms, onTerm }) {
  return text.split(/\[\[(.+?)\]\]/).map((part, i) => {
    if (i % 2 === 0) return <span key={i}><MathText text={part} /></span>;
    const defined = terms.some((t) => t.term === part);
    return defined ? (
      <button key={i} className="key" onClick={() => onTerm(part)}><MathText text={part} /></button>
    ) : (
      <span key={i}><MathText text={part} /></span>
    );
  });
}

function Section({ course, section, index, open, onToggle, onPractice, progress, onSeen, playable, qById }) {
  const [tab, setTab] = useState('analogies');
  const [focus, setFocus] = useState(null);
  const count = section.questionIds?.length ?? 0;
  const [n, setN] = useState(Math.min(5, count));
  const [opts, setOpts] = useState(TRAINING);
  const pct = sectionPct(course.id, section, progress, playable);
  // Questions de la section, les moins maîtrisées en tête.
  const questions = (section.questionIds ?? [])
    .map((id) => qById[id])
    .filter(Boolean)
    .map((q) => ({ q, pct: questionPct(progress, q.id) }))
    .sort((a, b) => a.pct - b.pct);
  const masteredQ = questions.filter((x) => x.pct === 100).length;

  const seeTerm = (term) => onSeen(course.id, noteKey(section.id, term));
  const pickTerm = (term) => {
    setFocus(term);
    setTab('terms');
    seeTerm(term);
  };

  return (
    <article className={`lesson-sec${open ? ' open' : ''}`}>
      <button className="lesson-head" aria-expanded={open} onClick={onToggle}>
        <span className="num">{index + 1}</span>
        <span className="lesson-title">{section.title}</span>
        <Bar pct={pct} />
<<<<<<< HEAD
        <span className="chev" aria-hidden="true">â–¾</span>
=======
        <span className="chev" aria-hidden="true" />
>>>>>>> 48e7859 (OO)
      </button>

      {open && (
        <div className="lesson-body">
          {(section.body ?? []).map((p, i) => (
            <p key={i}>
              <Body text={p} terms={section.terms ?? []} onTerm={pickTerm} />
            </p>
          ))}

          <div className="lesson-tabs" role="tablist">
            {TABS.map(([id, label]) => (
              <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>
                {label}
              </button>
            ))}
          </div>

          {tab === 'analogies' && (
            <ul className="analogies">
              {(section.analogies ?? []).map((a, i) => (
                <li key={a.theme ?? i}>
                  <b>{a.theme}</b>
                  <span><MathText text={a.text ?? ''} /></span>
                </li>
              ))}
            </ul>
          )}

          {tab === 'terms' && (
            <dl className="terms">
              {(section.terms ?? []).map((t) => {
                const seen = notionRead(course.id, section.id, t.term, progress);
                return (
                  <div key={t.term} className={focus === t.term ? 'focus' : ''}>
                    <button className="term-btn" onClick={() => seeTerm(t.term)}>
                      <dt>
                        <MathText text={t.term} />
                        {t.formula && <MathText as="code" text={t.formula} />}
                      </dt>
                      <span className={`tag ${seen ? 'ok' : ''}`}>{seen ? 'Lue' : 'À lire'}</span>
                    </button>
                    <dd><MathText text={t.def} /></dd>
                  </div>
                );
              })}
            </dl>
          )}

          {LENS_TABS.has(tab) && <Lens id={tab} section={section} />}

          {tab === 'practice' && (
            <div className="lesson-practice">
              <p className="muted">
                {masteredQ}/{count} question{count > 1 ? 's' : ''} maîtrisée{count > 1 ? 's' : ''} à 100 %. Les moins maîtrisées sont en tête.
              </p>
              {questions.length > 0 && (
                <ul className="q-list">
                  {questions.map(({ q, pct: qp }) => (
                    <li key={q.id} className="q-row">
                      <Bar pct={qp} />
                      <span className="q-text"><MathText text={q.prompt ?? q.template?.prompt ?? ''} /></span>
                    </li>
                  ))}
                </ul>
              )}
              <label className="count-pick">
                Nombre de questions
                <select value={n} onChange={(e) => setN(Number(e.target.value))} disabled={!count}>
                  {Array.from({ length: count }, (_, i) => i + 1).map((k) => (
                    <option key={k} value={k}>{k} / {count}</option>
                  ))}
                </select>
              </label>
              <RepeatOptions value={opts} onChange={setOpts} />
              <button className="btn btn-primary" disabled={!count} onClick={() => onPractice(section, { ...opts, count: n })}>
                Sâ€™exercer sur {n} question{n > 1 ? 's' : ''}
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

/** Un cours, replié par défaut : son ouverture révèle ses compétences, elles-mêmes dépliables une à une. */
function CourseItem({ course, progress, onPractice, onSeen, playable, qById }) {
  const [open, setOpen] = useState(false);
  const [openSection, setOpenSection] = useState(null);
  const mastered = courseMastered(course, progress, playable);
  return (
<<<<<<< HEAD
    <li className={`course-item${open ? ' open' : ''}`}>
      <button className="course-card" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <b>{course.title}</b>
        {mastered && <span className="tag ok">Maîtrisé à fond</span>}
        <Bar pct={coursePct(course, progress, playable)} />
        <span className="chev" aria-hidden="true">â–¾</span>
      </button>
      {open && (
        <div className="course-body">
          {course.intro && <p className="muted">{course.intro}</p>}
          <div className="lesson-list">
            {course.sections.map((s, i) => (
              <Section
                key={s.id}
                course={course}
                section={s}
                index={i}
                open={openSection === s.id}
                onToggle={() => setOpenSection(openSection === s.id ? null : s.id)}
                onPractice={onPractice}
                progress={progress}
                playable={playable}
                onSeen={onSeen}
                qById={qById}
              />
            ))}
          </div>
=======
    <div className="cours">
      <button className="pill back" onClick={onBack}>Tous les cours</button>
      <section className="hero">
        <div className="hero-main">
          <span className="eyebrow">{course.subjectName} · {course.chapter}</span>
          <h1>{course.title}</h1>
          <p className="muted">{course.intro}</p>
          <Bar pct={coursePct(course, progress, playable)} />
>>>>>>> 48e7859 (OO)
        </div>
      )}
    </li>
  );
}

/** Vue « Cours » : catégories, matières, chapitres, cours. Tout est replié par défaut. */
export default function Cours({ subjects, progress, onSeen, onPractice, playable, bank = [] }) {
  const [openSubs, setOpenSubs] = useState(() => new Set());
  const tree = buildTree(subjects);
  const qById = useMemo(() => Object.fromEntries(bank.map((q) => [q.id, q])), [bank]);

  const toggleSub = (id) =>
    setOpenSubs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  if (tree.length === 0) return <p className="muted">Aucun cours disponible pour le moment.</p>;

  return (
    <div className="cours">
      {tree.map((cat) => (
        <section key={cat.cat} className="cours-cat">
          <h2 className="cat-title">{cat.label}</h2>
          {cat.subjects.map((sub) => (
<<<<<<< HEAD
            <details key={sub.id} className="subject-block" open={openSubs.has(sub.id)} style={{ '--c': sub.color }}>
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  toggleSub(sub.id);
                }}
              >
                <span>{sub.emoji} {sub.name}</span>
=======
            <details key={sub.id} className="subject-block" open style={{ '--c': sub.color }}>
              <summary>
                <span>{sub.name}</span>
>>>>>>> 48e7859 (OO)
                <Bar pct={groupPct(sub.courses, progress, playable)} />
              </summary>
              {openSubs.has(sub.id) &&
                sub.chapters.map((ch) => (
                  <div key={ch.title} className="chapter">
                    <h3>{ch.title} <Bar pct={groupPct(ch.courses, progress, playable)} /></h3>
                    <ul className="course-cards">
                      {ch.courses.map((c) => (
                        <CourseItem
                          key={c.id}
                          course={c}
                          progress={progress}
                          onPractice={onPractice}
                          onSeen={onSeen}
                          playable={playable}
                          qById={qById}
                        />
                      ))}
                    </ul>
                  </div>
                ))}
            </details>
          ))}
        </section>
      ))}
    </div>
  );
}