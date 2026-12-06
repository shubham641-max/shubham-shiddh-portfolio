import { about } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import RotatingBadge from "./ui/RotatingBadge";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__ghost" aria-hidden="true">
        01
      </div>
      <div className="about__asterisk" aria-hidden="true">
        ✦
      </div>

      <div className="shell about__grid">
        <aside className="about__aside">
          <p className="section-label">{about.label}</p>

          <RotatingBadge
            className="about__badge"
            text="DATA · DESIGN · SYSTEMS · DATA · DESIGN · SYSTEMS · "
            duration={26}
          />

          <p className="about__coords">
            26.9124° N
            <br />
            75.7873° E
          </p>
        </aside>

        <div className="about__main">
          <Reveal>
            <h2 className="about__title">
              {about.title}
              <span className="about__title-accent serif italic">{about.titleAccent}</span>
            </h2>
          </Reveal>

          <div className="about__body">
            <div className="about__prose">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.08}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="about__side" delay={0.12}>
              <p className="about__note">{about.note}</p>
              <dl className="about__facts">
                {about.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal className="about__skills" delay={0.1}>
            <p className="section-label">TOOLKIT / 09</p>
            <ul className="about__skill-list">
              {about.skills.map((skill, index) => (
                <li key={skill}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
