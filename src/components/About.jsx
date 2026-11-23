import { profile } from '../data/portfolio';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section__head">
        <p className="eyebrow">01 — About</p>
        <h2 className="section__title">Designing and building, side by side.</h2>
      </div>
      <div className="about">
        <div className="about__copy">
          {profile.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="about__facts">
          {profile.facts.map((fact) => (
            <div key={fact.label} className="about__fact">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
