// components/ProjectCard.tsx
// Used on /projects (one per project) and on Home ("My latest project").
import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/data/projects'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group flex flex-col items-start gap-4 rounded-xl border border-base-content/40 p-4 transition-colors hover:border-base-content hover:bg-base-200 sm:flex-row sm:items-center"
    >
      <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-lg sm:h-24 sm:w-44 max-w-3xl">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(min-width: 640px) 176px, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-xl font-bold">{project.title}</h3>
          <span className="badge border-none bg-pink-500 font-bold text-black">
            {project.badge}
          </span>
        </div>
        <p className="mt-2 text-base opacity-80">{project.description}</p>
      </div>
    </Link>
  )
}