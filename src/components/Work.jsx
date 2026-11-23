import { projects } from '../data/portfolio';

export default function Work() {
  return (
    <section className="section" id="work">
      <div className="section__head">
        <p className="eyebrow">02 — Selected work</p>
        <h2 className="section__title">A few things I have made.</h2>
      </div>
      <ol className="work">
        {projects.map((project, index) => (
          <li className="work__item" key={project.title}>
            <div className="work__index">{String(index + 1).padStart(2, '0')}</div>
            <div className="work__body">
              <div className="work__meta">
                <span>{project.year}</span>
                <span className="work__dot" aria-hidden="true" />
                <span>{project.role}</span>
              </div>
              <h3 className="work__title">{project.title}</h3>
              <p className="work__summary">{project.summary}</p>
            </div>
            <span
              className="work__swatch"
              style={{ background: project.accent }}
              aria-hidden="true"
            >
              {project.tag}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
