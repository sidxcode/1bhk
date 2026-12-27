import Link from "next/link";
import { projects } from "./projects";

// Sample project copy and credits, except for Artifex Law.
export const projectDetails = {
  eatree: {
    description: "Making meal planning easier with Eatree",
    year: 2025,
    services: ["Product Design", "User Research", "Prototyping"],
    collaborators: "Mira Shah",
  },
  "artifex-law": {
    description: "Increasing footfall for Artifex Law",
    year: 2026,
    services: ["Framer Development", "Website Design", "Art Direction"],
    collaborators: "Prabhav Khandelwal",
  },
  "lotus-glades": {
    description: "Designing a booking site for Lotus Glades",
    year: 2025,
    services: ["Brand Identity", "Website Design", "Development"],
    collaborators: "Rohan Mehta",
  },
  jsid: {
    description: "Building a digital design archive for JSID",
    year: 2024,
    services: ["Art Direction", "Interaction Design", "Development"],
    collaborators: "Anika Rao",
  },
};

export const slides = [projects[1], projects[0], ...projects.slice(2)];

export function ProjectCard({ index, caseStudy = false }) {
  const project = projectDetails[slides[index].id];
  return (
    <article className="panel details" aria-live="polite" aria-atomic="true">
      <header>
        <h1>{project.description}</h1>
        <span>{index + 1}/{slides.length}</span>
      </header>
      <div>
        <h2>Year</h2>
        <p>{project.year}</p>
        <h2>Services</h2>
        <p className="services">{project.services.map(service => <span key={service}>{service}</span>)}</p>
        <h2>Collaborators</h2>
        <p>{project.collaborators}</p>
      </div>
      {caseStudy ? (
        <Link className="action" href="/work">Back to Work</Link>
      ) : (
        <Link className="action" href={`/work/${slides[index].id}`}>Case Study</Link>
      )}
    </article>
  );
}
