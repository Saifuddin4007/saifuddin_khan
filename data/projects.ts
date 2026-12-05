import type { IconType } from "react-icons";
import { BsRecordCircle } from "react-icons/bs";
import {
  FaLayerGroup,
  FaDatabase,
  FaArrowsAlt,
  FaShieldAlt,
  FaServer,
  FaNetworkWired,
  FaRobot,
  FaCloud,
  FaHeartbeat,
  FaTasks,
  FaSyncAlt,
  FaDocker,
  FaTerminal,
  FaPlug,
  FaGitAlt,
  FaUndoAlt,
} from "react-icons/fa";
import { SiAxios, SiVite } from "react-icons/si";

// Colour of a section's group titles. Mapped to real classes in the detail page.
export type Tone = "primary" | "warning";

export type TechGroup = {
  title: string;
  icon: IconType;
  items: string[];
};

export type Section = {
  heading: string; // e.g. "Frontend", "Backend & AWS Infrastructure"
  intro?: string; // small grey line under the heading
  tone: Tone;
  groups: TechGroup[];
};

export type Project = {
  id: string; // becomes the URL: /projects/<id>
  title: string;
  badge: string; // e.g. "On Production"
  description: string; // one-liner shown on cards + detail header
  image: string; // screenshot path inside /public
  deployedUrl: string;
  githubUrl?: string; // optional: shows a "Source" button if present
  featured?: boolean; // true = shown in Home's "My latest project"
  about: string; // paragraph under "About the Project"
  sections: Section[];
  workflow?: {
    image: string;
    caption?: string;
  };
};

export const projects: Project[] = [
  {
    id: "ai-mock-interviewer",
    title: "Audio-Based AI Mock Interviewer ",
    badge: "Deployed",
    description:
      "LLM featured audio based AI Mock Interviewer which takes technical interviews ",
    image: "/mock-interviewer.jpeg",
    deployedUrl: "https://audio-based-ai-mock-interviewer.vercel.app",
    githubUrl:
      "https://github.com/Saifuddin4007/Audio_based_AI_Mock_Interviewer",
    featured: true,
    about:
      "Built a voice-based mock interview platform using React, Node.js, and FastAPI, where candidates speak answers transcribed by Groq Whisper and receive follow-up questions from an LLM. Separated services across Vercel, Render, and a dedicated TTS instance, with MongoDB for persistence and Redis for live session state. Secured with JWT auth and HttpOnly cookies, while handling real-world issues like cold starts, empty transcripts, and temporary file cleanup.",
    sections: [
      {
        heading: "Frontend",
        intro: "SPA built with React and the following main libraries:",
        tone: "primary",
        groups: [
          {
            title: "UI & Styling",
            icon: FaLayerGroup,
            items: ["CSS", "Tailwindcss"],
          },
          { title: "State & Data", icon: FaDatabase, items: ["React.js"] },
          { title: "Interactivity", icon: FaArrowsAlt, items: ["Typescript"] },
          {
            title: "Frontend Build/Development Tooling",
            icon: SiVite,
            items: ["Vite"],
          },
          { title: "API communication", icon: SiAxios, items: ["Axios"] },
          {
            title: "Browser Audio Recording",
            icon: BsRecordCircle,
            items: ["MediaRecorder API"],
          },
        ],
      },

      {
        heading: "Backend & Infrastructure",
        intro:
          "Node/Express API with a separate FastAPI service for text-to-speech:",
        tone: "warning",
        groups: [
          {
            title: "Compute",
            icon: FaServer,
            items: ["Node.js", "Express.js", "FastAPI"],
          },
          {
            title: "Networking & API",
            icon: FaNetworkWired,
            items: ["RESTful API", "HTTP"],
          },
          {
            title: "Auth & Validation",
            icon: FaShieldAlt,
            items: ["JWT", "Refresh Token", "Zod"],
          },
          {
            title: "Data & Storage",
            icon: FaDatabase,
            items: [
              "MongoDB (sessions, questions, answers, results)",
              "Redis (live conversation)",
              "Cloudinary (temporary recordings)",
            ],
          },
          {
            title: "AI & Voice",
            icon: FaRobot,
            items: [
              "LangChain + Groq (next question from the conversation)",
              "Groq Whisper (speech-to-text)",
              "Piper (text-to-speech)",
            ],
          },
          {
            title: "Hosting",
            icon: FaCloud,
            items: [
              "Vercel (React + TypeScript frontend)",
              "Render (Node/Express API)",
              "Render (FastAPI + Piper TTS service)",
            ],
          },
          {
            title: "Reliability",
            icon: FaHeartbeat,
            items: [
              "Cold-start wake-up and health check for TTS",
              "Empty transcript handling",
              "Temporary recording cleanup",
            ],
          },
        ],
      },
    ],
    workflow: {
      image: "/ai-mock-interviewer-workflow.png",
      caption: "Voice interview flow across the React frontend, Express API and FastAPI TTS service",
    },
  },
  {
    id: "async-document-processing",
    title: "Asynchronous Document Processing System",
    badge: "Out of Service(Free tier end)",
    description:
      "Extract information from document/pdf asynchronously using background workers",
    image: "/doc-processor.jpeg",
    deployedUrl: "https://asynchronous-document-processing-sy.vercel.app/",
    githubUrl:
      "https://github.com/Saifuddin4007/asynchronous_document_processing_sys",
    featured: true,
    about:
      "Built an async document processing system using Node.js, BullMQ, and Redis to offload heavy file parsing from the main thread, with retry logic and real-time status polling. Containerized the entire stack—Express, PostgreSQL, and Redis—using Docker Compose to ensure consistent environments and reliable background job handling.",
    sections: [
      {
        heading: "Frontend",
        intro: "Built DPA with Javascript, React and CSS:",
        tone: "primary",
        groups: [
          {
            title: "UI & Styling",
            icon: FaLayerGroup,
            items: ["CSS"],
          },
          { title: "State & Data", icon: FaDatabase, items: ["React.js"] },
          { title: "Interactivity", icon: FaArrowsAlt, items: ["Javascript"] },
          {
            title: "Frontend Build/Development Tooling",
            icon: SiVite,
            items: ["Vite"],
          },
          { title: "API communication", icon: SiAxios, items: ["Axios"] },
        ],
      },

      {
        heading: "Backend & Infrastructure",
        intro:
          "Express API with a Redis-backed job queue and PostgreSQL storage:",
        tone: "warning",
        groups: [
          {
            title: "API",
            icon: FaNetworkWired,
            items: [
              "Node.js",
              "Express.js",
              "RESTful API",
              "Multer (file uploads)",
            ],
          },
          {
            title: "Queue & Jobs",
            icon: FaTasks,
            items: [
              "BullMQ + Redis",
              "Retry strategies",
              "Exponential backoff",
              "Failure event hooks",
            ],
          },
          {
            title: "Status Tracking",
            icon: FaSyncAlt,
            items: ["Polling endpoints", "Real-time queue states"],
          },
          { title: "Database", icon: FaDatabase, items: ["PostgreSQL"] },
          {
            title: "DevOps",
            icon: FaDocker,
            items: ["Docker", "Docker Compose (PostgreSQL, Redis, Express)"],
          },
        ],
      },
    ],
    workflow: {
      image: "/async-document-processing-workflow.png",
      caption: "Upload, queue, background processing and download, handled by BullMQ and Redis",
    },
  },
  {
    id: "github-automation-cli",
    title: "GitHub Automation CLI Tool",
    badge: "Published at npm",
    description: "CLI based Git/Github automation tool",
    image: "/github-cli.jpeg",
    deployedUrl: "https://www.npmjs.com/package/@saif_007/git-auto-cli",
    githubUrl: "https://github.com/Saifuddin4007/github-automation-cli",
    featured: true,
    about:
      "Published an open-source Node.js CLI on npm that automates GitHub repo creation and local Git setup using the GitHub REST API. Handles multi-step workflows with partial rollback logic to clean up local state if network failures occur during remote provisioning.",
    sections: [
      {
        heading: "Tooling & Architecture",
        intro:
          "Node.js command-line tool built around Git and the GitHub REST API:",
        tone: "warning",
        groups: [
          {
            title: "Runtime & Packaging",
            icon: FaTerminal,
            items: ["Node.js", "npm (published package)"],
          },
          {
            title: "Integrations",
            icon: FaPlug,
            items: ["GitHub REST API", "Remote repository provisioning"],
          },
          {
            title: "Git Automation",
            icon: FaGitAlt,
            items: [
              "Repository initialization",
              "Commit staging",
              "Remote GitHub creation",
            ],
          },
          {
            title: "Reliability",
            icon: FaUndoAlt,
            items: [
              "Multi-command workflows",
              "Partial rollback on network failure",
            ],
          },
        ],
      },
    ],
    workflow: {
      image: "/git-automation-cli-workflow.png",
      caption: "From one command to a pushed repo, with rollback on failure",
    },
  },
];

// Home page uses this. Falls back to the first project if none is flagged.
export function getLatestProject(): Project {
  return projects.find((p) => p.featured) ?? projects[0];
}
