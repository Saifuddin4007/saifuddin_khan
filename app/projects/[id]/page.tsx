// app/projects/[id]/page.tsx
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { projects, type Tone } from "@/data/projects";


const toneText: Record<Tone, string> = {
  primary: "text-primary",
  warning: "text-warning",
};

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) notFound();

  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8 py-10">
      {/* Back link */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm opacity-70 transition-opacity hover:opacity-100"
      >
        <FaArrowLeft /> Back to Projects
      </Link>

      {/* Header: title + badge + description on the left, buttons on the right */}
      <div className="mt-3 flex flex-col items-start gap-4 sm:flex-row sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold">{project.title}</h1>
            <span className="badge border-none bg-pink-500 font-bold text-black">
              {project.badge}
            </span>
          </div>
          <p className="mt-1 opacity-70">{project.description}</p>
        </div>

        <div className="flex shrink-0 gap-2">
          <a
            href={project.deployedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <FaExternalLinkAlt /> Visit Site
          </a>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              <FaGithub /> Source
            </a>
          )}
        </div>
      </div>

      {/* Screenshot */}
      <div className="relative mt-8 aspect-[2/1] w-full overflow-hidden rounded-lg border border-base-content/20">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          sizes="(min-width: 1024px) 896px, 100vw"
          className="object-cover"
        />
      </div>

      {/* About */}
      <h2 className="mt-10 text-xl font-bold">About the Project</h2>
      <p className="mt-3 text-justify text-sm leading-relaxed opacity-80">
        {project.about}
      </p>

      {/* Workflow */}
      {project.workflow && (
        <section className="mt-10">
          <h2 className="text-xl font-bold">Project Workflow</h2>

          <a
            href={project.workflow.image}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-lg border border-base-content/20 bg-base-200 p-3"
          >
            <Image
              src={project.workflow.image}
              alt={`${project.title} workflow diagram`}
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 896px, 100vw"
              className="h-auto w-full rounded"
            />
          </a>

          {project.workflow.caption && (
            <p className="mt-2 text-center text-sm opacity-70">
              {project.workflow.caption}
            </p>
          )}
        </section>
      )}

      {/* Sections: Frontend, Backend, ... (as many as the project defines) */}
      {project.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-xl font-bold">{section.heading}</h2>
          {section.intro && (
            <p className="mt-1 text-sm opacity-70">{section.intro}</p>
          )}

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {section.groups.map(({ title, icon: Icon, items }) => (
              <div key={title} className="rounded-lg bg-base-200 p-4">
                <h3
                  className={`flex items-center gap-2 text-sm font-semibold ${toneText[section.tone]}`}
                >
                  <Icon /> {title}
                </h3>
                <ul className="mt-3 space-y-1 text-sm opacity-80">
                  {items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
