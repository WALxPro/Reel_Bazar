import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import ProjectFilters from "./ProjectFilters";
import { portfolioProjects } from "../data/projects";
import { Reveal } from "./Motion";

export default function Work() {
  const [filter, setFilter] = useState("Video editing");

  const visibleProjects = useMemo(
    () => portfolioProjects.filter((project) => project.type === filter),
    [filter]
  );

  return (
    <section className="rb-section rb-portfolio" aria-label="Video editing portfolio samples">
      <div className="rb-wrap">
        <Reveal variant="heading">
          <p className="rb-eyebrow">Selected projects</p>
          <h2>Made with <em>intention.</em></h2>
          <p className="rb-subtitle">
            Browse examples of our editing across social video, long-form content and motion graphics. Each project page explains the creative choices behind the edit.
          </p>
          <p className="rb-subtitle">
            These samples highlight the work itself. We only publish client names, testimonials or performance figures when they are approved and can be accurately substantiated.
          </p>
        </Reveal>

        <ProjectFilters active={filter} onChange={setFilter} />

        <div className="rb-project-grid">
          {visibleProjects.map((project) => (
            <Reveal key={project.id} variant="card">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <div className="rb-bundle rb-portfolio-cta">
          <p>Have something in mind?</p>
          <h3>Let’s shape your <em>next edit.</em></h3>
          <Link className="rb-button rb-glow" to="/contact">
            Start a project ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
