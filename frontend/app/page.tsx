import { ArrowDown, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProjectCard from "@/components/ui/ProjectCard";
import SkillBadge from "@/components/ui/SkillBadge";
import ExperienceTimeline from "@/components/ui/ExperienceTimeline";

const projects = [
  {
    projectId: "airline-booking-platform",
    title: "Airline Booking Platform",
    company: "BCS Technology International",
    description:
      "A large-scale airline booking platform built with Next.js monorepo micro-frontend architecture, integrated with Navitaire services. Features SSR/SSG, tab-based session management, Redis caching, and RabbitMQ messaging for high-performance booking flows.",
    tags: ["Next.js", "Node.js", "gRPC", "Redis", "RabbitMQ", "AWS Cognito", "Monorepo"],
    icon: "✈️",
  },
  {
    projectId: "pawning-mobile-app",
    title: "Pawning Mobile Application",
    company: "Neuronic Systems",
    description:
      "Full-stack backend services for a pawning mobile application built with Django and PostgreSQL. Implemented secure authentication, authorization workflows, and RESTful APIs consumed by both mobile and web clients.",
    tags: ["Django", "Python", "PostgreSQL", "REST API", "Next.js", "Tailwind CSS"],
    icon: "🏦",
  },
  {
    projectId: "ethereum-wallet-extension",
    title: "Ethereum Wallet Extension",
    company: "BotCalm",
    description:
      "A secure Ethereum wallet browser extension supporting blockchain transactions and wallet interactions. Built with React and Redux for state management, with a focus on security and seamless user experience.",
    tags: ["React", "Redux", "Express.js", "Ethereum", "Web3", "Blockchain"],
    icon: "💎",
  },
  {
    projectId: "hr-management-system",
    title: "HR Management System",
    company: "Dockyard Total Solutions",
    description:
      "A role-based HR Management System with approval workflows, built using React on the frontend and ASP.NET with MSSQL on the backend. Implements complex permission hierarchies and document management.",
    tags: ["React", "ASP.NET", "MSSQL", "Role-Based Access"],
    icon: "📋",
  },
];

export default function Home() {
  return (
    <div className="relative">
      {/* ===== HERO SECTION ===== */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
        {/* Background gradient orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-cyan-accent/5 blur-[128px]" />
          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-accent/5 blur-[128px]" />
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-accent/3 blur-[96px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          {/* Status badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-400 backdrop-blur-sm fade-in-up">
            <Sparkles className="h-4 w-4 text-cyan-accent" />
            <span>AI-Powered Portfolio · Available for hire</span>
          </div>

          {/* Main heading */}
          <h1
            className="mb-6 text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            Hi, I&apos;m{" "}
            <span className="gradient-text">Brahmiraj</span>
          </h1>

          {/* Subtitle */}
          <p
            className="mx-auto mb-4 max-w-2xl text-xl text-zinc-400 sm:text-2xl fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Full Stack Software Engineer
          </p>
          <p
            className="mx-auto mb-10 max-w-lg text-base text-zinc-500 leading-relaxed fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            Specializing in Next.js, React, Node.js & Django. Building scalable
            cloud-native apps with microservices, AI, and modern DevOps.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col items-center justify-center gap-4 sm:flex-row fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <Button
              size="lg"
              className="rounded-full bg-gradient-to-r from-cyan-accent to-blue-accent px-8 text-base font-semibold text-white hover:opacity-90 transition-opacity border-0"
              asChild
            >
              <a href="#projects">
                View Projects
                <ArrowDown className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full border-white/10 bg-white/5 px-8 text-base text-zinc-300 hover:bg-white/10 hover:text-white"
            >
              <Download className="mr-2 h-4 w-4" />
              Resume
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-5 w-5 text-zinc-600" />
        </div>
      </section>

      {/* ===== ABOUT & SKILLS SECTION ===== */}
      <section id="about" className="relative px-6 py-24">
        <div className="section-divider mb-24" />
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex items-center gap-2">
            <div className="h-1 w-8 rounded-full bg-gradient-to-r from-cyan-accent to-blue-accent" />
            <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
              About Me
            </span>
          </div>
          <h2 className="mb-12 text-3xl font-bold text-white sm:text-4xl">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>

          <div className="grid gap-12 md:grid-cols-2">
            {/* Bio */}
            <div>
              <p className="mb-6 text-base leading-relaxed text-zinc-400">
                Full Stack Software Engineer with experience designing and building
                scalable, cloud-native web applications using React, Next.js, Node.js,
                and Python (Django). Strong expertise across frontend, backend, API
                design, authentication and authorization, microservices, and CI/CD
                pipelines on AWS.
              </p>
              <p className="mb-6 text-base leading-relaxed text-zinc-400">
                Currently working as a Consultant Next.js Developer at BCS Technology
                International, building a large-scale airline booking platform with
                micro-frontend architecture.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="rounded-lg border border-white/5 bg-white/[0.03] px-4 py-2">
                  <p className="text-2xl font-bold text-white">3+</p>
                  <p className="text-xs text-zinc-500">Years Experience</p>
                </div>
                <div className="rounded-lg border border-white/5 bg-white/[0.03] px-4 py-2">
                  <p className="text-2xl font-bold text-white">4+</p>
                  <p className="text-xs text-zinc-500">Companies</p>
                </div>
                <div className="rounded-lg border border-white/5 bg-white/[0.03] px-4 py-2">
                  <p className="text-2xl font-bold text-white">10+</p>
                  <p className="text-xs text-zinc-500">Technologies</p>
                </div>
              </div>
            </div>

            {/* Skills */}
            <SkillBadge />
          </div>
        </div>
      </section>

      {/* ===== PROJECTS SECTION ===== */}
      <section id="projects" className="relative px-6 py-24">
        <div className="section-divider mb-24" />
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex items-center gap-2">
            <div className="h-1 w-8 rounded-full bg-gradient-to-r from-blue-accent to-purple-accent" />
            <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
              Portfolio
            </span>
          </div>
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="mb-12 max-w-lg text-base text-zinc-500">
            Stare at any project card and the AI Observer will surface deep
            technical insights. <span className="text-cyan-accent">Coming soon.</span>
          </p>

          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard key={project.projectId} {...project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE SECTION ===== */}
      <section id="experience" className="relative px-6 py-24">
        <div className="section-divider mb-24" />
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex items-center gap-2">
            <div className="h-1 w-8 rounded-full bg-gradient-to-r from-purple-accent to-pink-500" />
            <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
              Career
            </span>
          </div>
          <h2 className="mb-12 text-3xl font-bold text-white sm:text-4xl">
            Work <span className="gradient-text">Experience</span>
          </h2>

          <ExperienceTimeline />
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section id="contact" className="relative px-6 py-24">
        <div className="section-divider mb-24" />
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="h-1 w-8 rounded-full bg-gradient-to-r from-cyan-accent to-blue-accent" />
            <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
              Get In Touch
            </span>
            <div className="h-1 w-8 rounded-full bg-gradient-to-r from-blue-accent to-cyan-accent" />
          </div>
          <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s Build Something{" "}
            <span className="gradient-text">Together</span>
          </h2>
          <p className="mb-10 text-base text-zinc-400 leading-relaxed">
            I&apos;m currently open to new opportunities and interesting projects.
            Whether you have a question or just want to say hi, my inbox is always
            open.
          </p>
          <Button
            size="lg"
            className="rounded-full bg-gradient-to-r from-cyan-accent to-blue-accent px-10 text-base font-semibold text-white hover:opacity-90 transition-opacity border-0"
            asChild
          >
            <a href="mailto:brahmirajt@gmail.com">
              Say Hello 👋
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
