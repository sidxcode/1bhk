import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../projects";
import { ProjectMedia } from "../project-media";

export function generateStaticParams() {
  return projects.map(({ id }) => ({ project: id }));
}

export default async function ProjectPage({ params }) {
  const { project: id } = await params;
  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <Link href="/work" className="text-sm text-[#2240d6] hover:underline">← Selected Work</Link>
      <h1 className="mt-4 text-4xl font-medium leading-none tracking-[-0.055em] sm:text-6xl">{project.name}</h1>
      {project.description && <p className="mt-3 text-sm text-[#555]">{project.description}</p>}
      <div className="mt-8"><ProjectMedia project={project} preload /></div>
      <Link href={`/work/${next.id}`} className="mt-8 flex items-center justify-between border-t border-[#d6d6d6] pt-4 hover:text-[#2240d6]">
        <span>Next project</span>
        <span>{next.name} <span aria-hidden="true">↗</span></span>
      </Link>
    </main>
  );
}
