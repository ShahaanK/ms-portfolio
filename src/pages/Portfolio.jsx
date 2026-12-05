import { Link } from 'react-router-dom';
import { Section } from '../components';
import { useScrollReveal } from '../utils/useScrollReveal';
import { OUTCOMES, PROJECTS, TRACK } from '../content/portfolio';
import './Portfolio.css';

const MARK = { 2: '●', 1: '○' };

export default function Portfolio() {
  useScrollReveal();

  return (
    <main className="pf">
      {/* ── INTRO ── */}
      <section className="pf-hero">
        <div className="pf-hero-inner">
          <div className="hero-label">IST 782 Portfolio · MS Applied Human-Centered AI · Syracuse University</div>
          <h1 className="pf-title">Shahaan Khan</h1>
          <p className="pf-lede">
            Over the last year and a half at Syracuse’s iSchool, I learned to build AI systems,
            measure whether they work, and ask who they might hurt. This portfolio shows that work
            through five projects, written for readers who are not AI experts.
          </p>
          <div className="pf-cta">
            <Link to="/projects" className="btn btn-primary">See the Projects</Link>
            <Link to="/video" className="btn btn-ghost">Watch the Video</Link>
            <Link to="/blog/ms-reflection" className="btn btn-ghost">Read the Reflection</Link>
          </div>
        </div>
      </section>
      <hr className="divider" />

      {/* ── OUTCOMES ── */}
      <Section
        id="outcomes"
        label="01 · Program Learning Outcomes"
        title="What the program set out to teach"
        description="The MS in Applied Human-Centered AI has four learning outcomes. Here is each one in the catalog’s words and in mine."
      >
        <div className="pf-outcomes reveal">
          {OUTCOMES.map((o, i) => (
            <article key={o.id} className="pf-card pf-card--center">
              <div className="pf-card-num">Outcome {i + 1}</div>
              <h3>{o.title}</h3>
              <p className="pf-official">“{o.official}”</p>
              <p>{o.plain}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* ── PROJECTS AT A GLANCE ── */}
      <Section
        id="projects"
        label="02 · Projects"
        title="Five projects, briefly"
        description="Four course projects and one internship project. Each card links to the full write-up."
      >
        <div className="pf-projects reveal">
          {PROJECTS.map((p) => (
            <Link key={p.id} to={`/projects#${p.id}`} className="pf-card pf-card--center pf-card--link">
              <div className="project-tag">{p.tag}</div>
              <h3>{p.title}</h3>
              <div className="pf-course">{p.course} · {p.term}</div>
              <p>{p.summary}</p>
              <span className="project-link-hint">Read more →</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* ── OUTCOME MAP ── */}
      <Section
        id="map"
        label="03 · How I Met Each Outcome"
        title="Which projects show which outcomes"
        description="● marks a project that is main evidence for an outcome. ○ marks supporting evidence."
      >
        <div className="pf-table-wrap reveal">
          <table className="pf-table">
            <thead>
              <tr>
                <th scope="col">Project</th>
                {OUTCOMES.map((o, i) => (
                  <th key={o.id} scope="col">{i + 1}. {o.short}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PROJECTS.map((p) => (
                <tr key={p.id}>
                  <th scope="row">
                    <Link to={`/projects#${p.id}`}>{p.title}</Link>
                    <span>{p.course.split(' · ')[0]}</span>
                  </th>
                  {OUTCOMES.map((o) => (
                    <td key={o.id} aria-label={p.outcomes[o.id] === 2 ? 'main evidence' : p.outcomes[o.id] === 1 ? 'supporting evidence' : 'not shown'}>
                      {MARK[p.outcomes[o.id]] || ''}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pf-explain reveal">
          {OUTCOMES.map((o, i) => {
            const main = PROJECTS.filter((p) => p.outcomes[o.id] === 2);
            const support = PROJECTS.filter((p) => p.outcomes[o.id] === 1);
            return (
              <div key={o.id} className="pf-explain-item">
                <h3>{i + 1}. {o.title}</h3>
                <ul>
                  {[...main, ...support].map((p) => (
                    <li key={p.id}>
                      <strong>{p.title}</strong>
                      {p.outcomes[o.id] === 1 ? ' (supporting)' : ''}: {p.outcomeNotes[o.id]}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ── TRACK ── */}
      <Section
        id="track"
        label="04 · My Track"
        title={`Track: ${TRACK.name}`}
      >
        <div className="pf-track reveal">
          <p>{TRACK.why}</p>
          <p>
            More about me, my research and my work history is on the <Link to="/about">About page</Link>.
          </p>
        </div>
      </Section>
    </main>
  );
}
