import { profile } from '../data/portfolio';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <div className="hero__text">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" />
            {profile.availability}
          </p>
          <h1 className="hero__title">
            {profile.name}
          </h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__tagline">{profile.tagline}</p>
          <div className="hero__actions">
            <a className="btn btn--solid" href="#work">
              View work
            </a>
            <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
        </div>
        <div className="hero__card" aria-hidden="true">
          <div className="hero__card-inner">
            <span className="hero__initials">{profile.initials}</span>
            <span className="hero__card-caption">{profile.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
