import Image from "next/image";
import artifexLaw from "./artifex-law.webp";

export function ProjectMedia({ project, preview = false, preload = false }) {
  if (project.id === "artifex-law") {
    return <Image src={artifexLaw} alt="Two people walking through a sunlit hall" className="block h-auto w-full" preload={preload} unoptimized />;
  }

  return (
    <div aria-hidden="true" className={preview ? "" : "space-y-6"}>
      <div className="w-full" style={{ backgroundColor: project.color, aspectRatio: preview ? "3 / 2" : project.ratio }} />
      {!preview && <div className="mx-auto aspect-[3/2] w-2/3" style={{ backgroundColor: project.secondary }} />}
    </div>
  );
}
