import { notFound } from "next/navigation";
import Portfolio from "../../portfolio";
import { ProjectCard, slides } from "../project-card";
import { ProjectMedia } from "../project-media";

export function generateStaticParams() {
  return slides.map(({ id }) => ({ project: id }));
}

export default async function ProjectPage({ params }) {
  const { project: id } = await params;
  const index = slides.findIndex(project => project.id === id);
  if (index === -1) notFound();

  const project = slides[index];
  return (
    <Portfolio>
      <section className="case-content" aria-label={project.name}>
        <ProjectCard index={index} caseStudy />
        <div className="case-media"><ProjectMedia project={project} preload /></div>
        {project.description && <p className="case-copy">{project.description}</p>}
      </section>
    </Portfolio>
  );
}
