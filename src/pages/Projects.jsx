import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { OUTCOMES, PROJECTS } from '../content/portfolio';
import './Portfolio.css';

const base = import.meta.env.BASE_URL;

export default function Projects() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [hash]);

  return (
    <main className="pf pf-page">
      <header className="pf-page-head">
        <div className="section-label">Project Descriptions</div>
        <h1 className="section-title">The Five Projects in Detail</h1>
        <p className="section-desc">
          For each project: the course, the goals, the tools, what I found, what I personally did,
          and which program outcomes it shows.
        </p>
        <nav className="pf-jump" aria-label="Jump to a project">
          {PROJECTS.map((p) => (
            <a key={p.id} href={`#${p.id}`}>{p.title}</a>
          ))}
        </nav>
      </header>

      {PROJECTS.map((p, i) => (
        <article key={p.id} id={p.id} className="pf-project">
          <div className="project-tag">{String(i + 1).padStart(2, '0')} · {p.tag}</div>
          <h2>{p.title}</h2>
          <dl className="pf-facts">
            <div><dt>Course</dt><dd>{p.course}</dd></div>
            <div><dt>When</dt><dd>{p.term}</dd></div>
            <div><dt>Team</dt><dd>{p.team}</dd></div>
          </dl>

          <p className="pf-summary">{p.summary}</p>

          <h3>Goals</h3>
          <ul>{p.goals.map((g) => <li key={g}>{g}</li>)}</ul>

          <h3>What I Built and Did</h3>
          <ul>{p.built.map((b) => <li key={b}>{b}</li>)}</ul>

          <h3>Technologies</h3>
          <div className="tech-tags">
            {p.tech.map((t) => <span key={t} className="tech-tag">{t}</span>)}
          </div>

          <h3>Actionable Insight</h3>
          <p>{p.insight}</p>

          <h3>My Contribution</h3>
          <p>{p.contribution}</p>

          <h3>Program Outcomes Shown</h3>
          <ul className="pf-outcome-list">
            {OUTCOMES.filter((o) => p.outcomes[o.id]).map((o) => (
              <li key={o.id}>
                <strong>{o.title}</strong>
                {p.outcomes[o.id] === 1 ? ' (supporting)' : ''}: {p.outcomeNotes[o.id]}
              </li>
            ))}
          </ul>

          {p.links.length > 0 && (
            <div className="project-multi-links pf-links">
              {p.links.map(({ url, label, local }) => (
                <a key={url} href={local ? `${base}${url}` : url} target="_blank" rel="noopener noreferrer" className="project-multi-link">
                  {label}
                </a>
              ))}
            </div>
          )}
        </article>
      ))}

      <div className="pf-page-foot">
        <Link to="/" className="btn btn-ghost">← Back to Overview</Link>
      </div>
    </main>
  );
}
