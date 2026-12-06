import { ArrowUpRight } from "lucide-react";
import { projects, work } from "../data/portfolio";
import ProjectArt from "./ProjectArt";
import Reveal from "./ui/Reveal";

function ProjectCard({ project, index }) {
  return (
    <Reveal
      as="article"
      className={`project project--${index + 1}`}
      delay={index * 0.05}
    >
      <a
        className="project__link"
        href={project.href}
        target="_blank"
        rel="noreferrer"
        aria-labelledby={`${project.id}-title`}
        data-cursor
        data-cursor-label="OPEN"
      >
        <div className="project__art" style={{ "--accent": project.accent }}>
          <ProjectArt kind={project.art} accent={project.accent} />
          <div className="project__art-meta">
            <span>{project.index}</span>
            <span>{project.role}</span>
          </div>
        </div>

        <div className="project__body">
          <div className="project__meta">
            <span>YEAR / {project.year}</span>
            <span>{String(project.tags.length).padStart(2, "0")} TOOLS</span>
          </div>

          <h3 id={`${project.id}-title`}>{project.title}</h3>
          <p>{project.description}</p>

          <div className="project__foot">
            <ul className="project__tags" aria-label="Tools used">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            <span className="project__cta">
              View on GitHub
              <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </div>
        </div>
      </a>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section id="work" className="work">
      <div className="work__ghost" aria-hidden="true">
        WORK
      </div>

      <div className="shell">
        <header className="work__head">
          <div>
            <p className="section-label">{work.label}</p>
            <Reveal>
              <h2 className="work__title">
                <span>{work.title[0]}</span>
                <span className="work__title-stroke">{work.title[1]}</span>
              </h2>
            </Reveal>
          </div>

          <Reveal className="work__intro-wrap" delay={0.1}>
            <p className="work__intro">{work.intro}</p>
            <div className="work__meta">
              <span>04 PROJECTS</span>
              <span>DATA / ML / INTERFACE</span>
            </div>
          </Reveal>
        </header>

        <div className="work__grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <Reveal className="work__more-wrap" delay={0.05}>
          <a
            className="work__more"
            href={work.moreHref}
            target="_blank"
            rel="noreferrer"
            data-cursor
            data-cursor-label="GITHUB"
          >
            <span>{work.moreLabel}</span>
            <ArrowUpRight size={22} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
