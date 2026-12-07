// app/resume/page.tsx
import type { IconType } from "react-icons";
import {
  FaCode,
  FaLayerGroup,
  FaDatabase,
  FaVial,
  FaTools,
  FaGraduationCap,
  FaDownload,
} from "react-icons/fa";

import {
  SiJavascript,
  SiPython,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiReact,
  SiNextdotjs,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiVitest,
  SiJest,
  SiGit,
  SiGithub,
  SiDocker,
  SiLinux,
} from "react-icons/si";
import { TbSql } from "react-icons/tb";

type Skill = {
  icon: IconType;
  label: string;
  color?: string; // brand color; leave out for black/white logos so they adapt to the theme
};

type SkillGroup = {
  title: string;
  icon: IconType;
  skills: Skill[];
};

const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: FaCode,
    skills: [
      { icon: SiJavascript, label: "JavaScript", color: "#f7df1e" },
      { icon: SiPython, label: "Python", color: "#3776ab" },
      { icon: SiTypescript, label: "TypeScript", color: "#3178c6" },
      { icon: TbSql, label: "SQL", color: "#38bdf8" },
    ],
  },
  {
    title: "Frameworks",
    icon: FaLayerGroup,
    skills: [
      { icon: SiNodedotjs, label: "Node.js", color: "#339933" },
      { icon: SiExpress, label: "Express.js" },
      { icon: SiReact, label: "React.js", color: "#61dafb" },
      { icon: SiNextdotjs, label: "Next.js" },
    ],
  },
  {
    title: "Databases",
    icon: FaDatabase,
    skills: [
      { icon: SiPostgresql, label: "PostgreSQL", color: "#336791" },
      { icon: SiMongodb, label: "MongoDB", color: "#47a248" },
      { icon: SiRedis, label: "Redis", color: "#dc382d" },
    ],
  },
  {
    title: "Testing",
    icon: FaVial,
    skills: [
      { icon: SiVitest, label: "Vitest", color: "#6e9f18" },
      { icon: SiJest, label: "Jest", color: "#c21325" },
    ],
  },
  {
    title: "Other Tools & Technologies",
    icon: FaTools,
    skills: [
      { icon: SiGit, label: "Git", color: "#f05032" },
      { icon: SiGithub, label: "GitHub" },
      { icon: SiDocker, label: "Docker", color: "#2496ed" },
      { icon: SiLinux, label: "Linux", color: "#fcc624" },
    ],
  },
];

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8 py-12">
      {/* Professional Profile */}
      <h1 className="text-3xl font-extrabold">Professional Profile</h1>
      <div className="mt-4 space-y-4 text-justify leading-relaxed text-base-content/80 [&_strong]:text-base-content">
        <p>
          I&apos;m Saifuddin, a <strong>backend developer</strong> from Odisha.
          I finished my B.Tech in Computer Science in 2025, and my projects so
          far lean toward the part of an app that users don&apos;t see:{" "}
          <strong>job queues</strong>, <strong>APIs</strong>, and what happens
          when something breaks.
        </p>

        <p>
          The one I&apos;d start with is a{" "}
          <strong>voice-based mock interviewer</strong>. You hear a question,
          answer out loud, and an LLM asks the next one based on the
          conversation so far. It also deals with the things that go wrong in
          practice: empty transcripts, a text-to-speech service that sleeps on
          Render, and temporary recordings that need deleting afterwards. I also
          built a <strong>document processing pipeline</strong> on{" "}
          <strong>BullMQ and Redis</strong> that keeps heavy file parsing off
          the main HTTP thread, and a <strong>CLI on npm</strong> that sets up a
          GitHub repo from the terminal and cleans up the local Git state if the
          network fails partway.
        </p>

        <p>
          I mostly work with{" "}
          <strong>Node.js, Express, PostgreSQL, Redis and Docker</strong>.
          I&apos;m looking for an{" "}
          <strong>entry-level backend or full-stack role</strong>.
        </p>
      </div>

      {/* Skills */}
      <h2 className="mt-12 text-3xl font-extrabold">Skills</h2>

      {skillGroups.map(({ title, icon: GroupIcon, skills }) => (
        <section key={title} className="mt-8">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-primary">
            <GroupIcon /> {title}
          </h3>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {skills.map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex h-22 flex-col items-center justify-center gap-2 rounded-lg bg-base-200"
              >
                <Icon className="text-4xl" style={{ color }} />
                <span className="text-xs opacity-80">{label}</span>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* Education */}
      <h2 className="mt-12 text-3xl font-extrabold">Education</h2>

      <section className="mt-8">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-primary">
          <FaGraduationCap /> Academic Background
        </h3>

        <div className="mt-4 rounded-lg bg-base-200 p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-bold">
              Government College of Engineering, Keonjhar
            </h4>
            <span className="text-sm opacity-70">2022 – 2025</span>
          </div>
          <p className="mt-1 text-sm opacity-80">
            Bachelor of Technology in Computer Science and Engineering.
          </p>
        </div>
      </section>

      Download
      <div className="mt-14 flex justify-center border-t border-base-content/10 pt-10">
        <a
          href="/Saifuddin_Khan_Resume.pdf"
          download="Saifuddin_Khan_Resume.pdf"
          className="btn btn-primary rounded-lg px-8 font-semibold"
        >
          <FaDownload /> Download Resume
        </a>
      </div>
    </div>
  );
}
