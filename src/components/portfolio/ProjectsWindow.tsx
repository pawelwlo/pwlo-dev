import { ArrowRight } from "lucide-react";
import { useState, type ReactNode } from "react";

import { projects, type Project } from "@/data/portfolioData";
import { getProjectTranslation, type Locale } from "@/i18n/translations";

type ProjectsWindowProps = {
  locale: Locale;
  copy: {
    title: string;
    toolsTitle: string;
    openProjectAction: string;
  };
  onSelectProject?: (projectId: string) => void;
};

function ProjectShot({
  project,
  title,
}: {
  project: Project;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !project.screenshotSrc) {
    return (
      <div className="project-shot project-shot-fallback" aria-hidden="true">
        <span>{title}</span>
      </div>
    );
  }

  return (
    <div className="project-shot project-shot-media">
      <img
        className="project-shot-image"
        src={project.screenshotSrc}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function ProjectCard({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const projectCopy = getProjectTranslation(locale, project.id);

  return (
    <article className="project-card">
      <a
        className="project-shot-link"
        href={project.previewUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={projectCopy.linkLabel}
      >
        <ProjectShot project={project} title={projectCopy.title} />
      </a>

      <div className="project-content">
        <h3>{projectCopy.title}</h3>
        <p className="project-category">{projectCopy.labels}</p>
        <p className="project-description">{projectCopy.description}</p>
        <a
          className="project-domain-link"
          href={project.previewUrl}
          target="_blank"
          rel="noreferrer"
        >
          {projectCopy.linkLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function ProjectSection({
  title,
  items,
  locale,
}: {
  title: string;
  items: Project[];
  locale: Locale;
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="projects-section">
      <div className="projects-intro">
        <h3>{title}</h3>
      </div>
      <div className="project-grid">
        {items.map((project) => (
          <ProjectCard key={project.id} project={project} locale={locale} />
        ))}
      </div>
    </section>
  );
}

export function ProjectsWindow({ locale, copy }: ProjectsWindowProps): ReactNode {
  const selectedProjects = projects.filter((project) => project.group === "selected");
  const toolProjects = projects.filter((project) => project.group === "tools");

  return (
    <div className="projects-layout">
      <ProjectSection title={copy.title} items={selectedProjects} locale={locale} />
      <ProjectSection title={copy.toolsTitle} items={toolProjects} locale={locale} />
    </div>
  );
}
