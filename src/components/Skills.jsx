import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section__head">
        <p className="eyebrow">03 — Skills</p>
        <h2 className="section__title">What I work with.</h2>
      </div>
      <div className="skills">
        {skills.map((group) => (
          <div className="skills__group" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
