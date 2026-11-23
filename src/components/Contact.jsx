import { profile } from '../data/portfolio';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact__inner">
        <p className="eyebrow">04 — Contact</p>
        <h2 className="contact__title">
          Have something worth building?
          <br />
          Let&rsquo;s talk.
        </h2>
        <p className="contact__note">
          The fastest way to reach me is email. I usually reply within a day.
        </p>
        <a className="contact__mail" href={`mailto:${profile.email}`}>
          {profile.email}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
