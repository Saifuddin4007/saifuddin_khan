import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import GithubChart from "@/components/GithubChart";
import {
  FaReact,
  FaLinux,
  FaDocker,
  FaGitAlt,
  FaPython,
  FaGithub,
  FaNetworkWired,
} from "react-icons/fa";
import {
  SiNodedotjs,
  SiTypescript,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiJavascript,
  SiExpress,
  SiOllama,
  SiLangchain,
} from "react-icons/si";
import { FaFileAlt, FaEnvelope } from "react-icons/fa";

const skills = [
  { icon: SiJavascript, label: "JavaScript", color: "#f7df1e" },
  { icon: SiNodedotjs, label: "Node.js", color: "#339933" },
  { icon: SiExpress, label: "Express", color: "#e8e8e8" },
  { icon: SiTypescript, label: "TypeScript", color: "#3178c6" },
  { icon: FaReact, label: "React", color: "#61dafb" },
  { icon: FaPython, label: "Python", color: "#3776ab" },
  { icon: SiOllama, label: "Ollama", color: "#ffffff" },
  { icon: SiLangchain, label: 'LangChain', color: '#2dd4bf' },
  { icon: FaNetworkWired, label: "RESTful API", color: "#9ca3af" },
  { icon: SiMysql, label: 'MySQL', color: '4aa3c8' },
  { icon: SiMongodb, label: "MongoDB", color: "#47a248" },
  { icon: SiPostgresql, label: "PostgreSQL", color: "#6b9bd1" },
  { icon: FaGitAlt, label: "Git", color: "#f05032" },
  { icon: FaGithub, label: "GitHub", color: "#e8eaea" },
  { icon: FaLinux, label: "Linux", color: "#fbc02d" },
  { icon: FaDocker, label: "Docker", color: "#2496ed" },
];
export default function Home() {
  const latestProject = projects[0];
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16">
      {/* Hero */}
      <section>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold">Saifuddin Khan</h1>
        <p className="mt-2 text-2xl sm:text-3xl font-semibold text-primary">
          Backend Developer
        </p>

        <p className="mt-12 text-base-content/80 rounded-2xl bg-base-200 p-5 sm:p-8 text-left sm:text-justify">
          <strong className="text-base-content">Backend developer</strong> from
          Odisha. I build APIs, job queues and developer tools with{" "}
          <strong className="text-base-content">
            Node.js, PostgreSQL and Redis
          </strong>
          , and my projects spend a lot of effort on{" "}
          <strong className="text-base-content">failure cases</strong>: retries,
          rollbacks, cleanup. Looking for an{" "}
          <strong className="text-base-content">
            entry-level backend or full-stack role
          </strong>
          .
        </p>

        {/* Skills */}
        <div className="mt-10 grid max-w-4xl grid-cols-[auto_auto] justify-between gap-y-4 sm:mt-12 sm:flex sm:flex-wrap sm:justify-start sm:gap-x-8">
          {skills.map(({ icon: Icon, label, color }) => (
            <span key={label} className="flex items-center gap-2 text-base">
              <Icon style={{ color }} className="text-xl" />
              {label}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-wrap gap-3 sm:mt-12 sm:gap-4">
          <Link
            href="/resume"
            className="btn btn-primary rounded-lg text-base font-semibold sm:text-lg"
          >
            <FaFileAlt /> View Resume
          </Link>
          <Link href="/contact" className="btn btn-outline rounded-lg text-base font-semibold sm:text-lg">
            <FaEnvelope /> Contact
          </Link>
        </div>
      </section>

      {/* Projects preview */}

      <section className="mt-16 sm:mt-24">
        <h2 className="text-3xl sm:text-4xl font-extrabold">My latest project</h2>

        <div className="max-w-3xl mt-5">
          <ProjectCard project={latestProject} />
        </div>
      </section>

      <section className="mt-16 sm:mt-24">
        <h2 className="text-3xl sm:text-4xl font-extrabold">GitHub Activity</h2>
        <p className="mt-3 text-lg opacity-70">
          My contributions over the last year.
        </p>

        <div className="mt-8">
          <GithubChart username="Saifuddin4007" />
        </div>
      </section>
    </div>
  );
}
