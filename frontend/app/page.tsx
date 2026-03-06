"use client";

import { ArrowDown, Download, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ProjectCard from "@/components/ui/ProjectCard";
import SkillBadge from "@/components/ui/SkillBadge";
import ExperienceTimeline from "@/components/ui/ExperienceTimeline";
import MotionWrapper, { StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import AnimatedText, { AnimatedCounter } from "@/components/ui/AnimatedText";
import AgentPanel from "@/components/ai/AgentPanel";
import Aurora from "@/components/ui/Aurora";
import { useAttention } from "@/hooks/useAttention";

const projects = [
  {
    projectId: "airline-booking-platform",
    title: "Airline Booking Platform",
    company: "BCS Technology International",
    description:
      "A large-scale airline booking platform built with Next.js monorepo micro-frontend architecture, integrated with Navitaire services. Features SSR/SSG, tab-based session management, Redis caching, and RabbitMQ messaging for high-performance booking flows.",
    tags: ["Next.js", "Node.js", "gRPC", "Redis", "RabbitMQ", "AWS Cognito", "Monorepo"],
    icon: "✈️",
    image: "/winlads.png",
  },
  {
    projectId: "pawning-mobile-app",
    title: "Pawning Mobile Application",
    company: "Neuronic Systems",
    description:
      "Full-stack backend services for a pawning mobile application built with Django and PostgreSQL. Implemented secure authentication, authorization workflows, and RESTful APIs consumed by both mobile and web clients.",
    tags: ["Django", "Python", "PostgreSQL", "REST API", "Next.js", "Tailwind CSS"],
    icon: "🏦",
    image: "/neuronic.png",
  },
  {
    projectId: "ethereum-wallet-extension",
    title: "Ethereum Wallet Extension",
    company: "BotCalm",
    description:
      "A secure Ethereum wallet browser extension supporting blockchain transactions and wallet interactions. Built with React and Redux for state management, with a focus on security and seamless user experience.",
    tags: ["React", "Redux", "Express.js", "Ethereum", "Web3", "Blockchain"],
    icon: "💎",
    image: "/blockchain.png",
  },
  {
    projectId: "hr-management-system",
    title: "HR Management System",
    company: "Dockyard Total Solutions",
    description:
      "A role-based HR Management System with approval workflows, built using React on the frontend and ASP.NET with MSSQL on the backend. Implements complex permission hierarchies and document management.",
    tags: ["React", "ASP.NET", "MSSQL", "Role-Based Access"],
    icon: "📋",
    image: "/hrm.png",
  },
];

export default function Home() {
  const {
    activeProjectId,
    insightData,
    isLoading,
    isVisible,
    handleProjectHover,
    handleProjectLeave,
    dismiss,
  } = useAttention();

  // Get project name from project ID
  const activeProject = projects.find((p) => p.projectId === activeProjectId);

  return (
    <div className="min-h-screen overflow-hidden relative">
      {/* Aurora WebGL Background placed at very back */}
      <div className="fixed inset-0 w-full h-full -z-10">
        <Aurora colorStops={["#00c6ff", "#0072ff", "#7a28cb"]} amplitude={2.0} blend={0.8} speed={1.8} />
      </div>

      <div className="relative z-10 w-full h-full">

        {/* ===== HERO SECTION ===== */}
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
          <div className="relative z-10 mx-auto max-w-4xl text-center">
            {/* Status badge */}
            <MotionWrapper delay={0.2}>
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-400 backdrop-blur-sm">
                <Sparkles className="h-4 w-4 text-cyan-accent" />
                <span>AI-Powered Portfolio · Available for hire</span>
              </div>
            </MotionWrapper>

            {/* Main heading */}
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl">
              <AnimatedText text="Hi, I'm" delay={0.3} />
              <br className="sm:hidden" />{" "}
              <AnimatedText text="Brahmiraj" delay={0.5} gradient />
            </h1>

            {/* Subtitle */}
            <MotionWrapper delay={0.7}>
              <p className="mx-auto mb-4 max-w-2xl text-xl text-zinc-400 sm:text-2xl">
                Full Stack Software Engineer
              </p>
            </MotionWrapper>

            <MotionWrapper delay={0.9}>
              <p className="mx-auto mb-10 max-w-lg text-base text-zinc-500 leading-relaxed">
                Specializing in Next.js, React, Node.js & Django. Building scalable
                cloud-native apps with microservices, AI, and modern DevOps.
              </p>
            </MotionWrapper>

            {/* CTA Buttons */}
            <MotionWrapper delay={1.1}>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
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
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="outline"
                    size="lg"
                    className="rounded-full border-white/10 bg-white/5 px-8 text-base text-zinc-300 hover:bg-white/10 hover:text-white"
                    asChild
                  >
                    <a href="/Brahmiraj_Tharmapalan_CV.pdf" target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4" />
                      Resume
                    </a>
                  </Button>
                </motion.div>
              </div>
            </MotionWrapper>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-5 w-5 text-zinc-600" />
          </motion.div>
        </section>

        {/* ===== ABOUT & SKILLS SECTION ===== */}
        <section id="about" className="relative px-6 py-24">
          <div className="section-divider mb-24" />
          <div className="mx-auto max-w-6xl">
            <MotionWrapper>
              <div className="mb-4 flex items-center gap-2">
                <div className="h-1 w-8 rounded-full bg-gradient-to-r from-cyan-accent to-blue-accent" />
                <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
                  About Me
                </span>
              </div>
            </MotionWrapper>

            <h2 className="mb-12 text-3xl font-bold text-white sm:text-4xl">
              <AnimatedText text="Skills &" />
              {" "}
              <AnimatedText text="Expertise" delay={0.2} gradient />
            </h2>

            <div className="grid gap-12 md:grid-cols-2">
              {/* Bio */}
              <div>
                <MotionWrapper delay={0.1}>
                  <p className="mb-6 text-base leading-relaxed text-zinc-400">
                    Full Stack Software Engineer with experience designing and building
                    scalable, cloud-native web applications using React, Next.js, Node.js,
                    and Python (Django). Strong expertise across frontend, backend, API
                    design, authentication and authorization, microservices, and CI/CD
                    pipelines on AWS.
                  </p>
                </MotionWrapper>
                <MotionWrapper delay={0.2}>
                  <p className="mb-6 text-base leading-relaxed text-zinc-400">
                    Currently working as a Consultant Next.js Developer at BCS Technology
                    International, building a large-scale airline booking platform with
                    micro-frontend architecture.
                  </p>
                </MotionWrapper>

                {/* Stats with animated counters */}
                <StaggerContainer className="flex flex-wrap gap-3" staggerDelay={0.15}>
                  <StaggerItem>
                    <div className="rounded-lg border border-white/5 bg-white/[0.03] px-4 py-2">
                      <p className="text-2xl font-bold text-white">
                        <AnimatedCounter target={3} suffix="+" />
                      </p>
                      <p className="text-xs text-zinc-500">Years Experience</p>
                    </div>
                  </StaggerItem>
                  <StaggerItem>
                    <div className="rounded-lg border border-white/5 bg-white/[0.03] px-4 py-2">
                      <p className="text-2xl font-bold text-white">
                        <AnimatedCounter target={4} suffix="+" />
                      </p>
                      <p className="text-xs text-zinc-500">Companies</p>
                    </div>
                  </StaggerItem>
                  <StaggerItem>
                    <div className="rounded-lg border border-white/5 bg-white/[0.03] px-4 py-2">
                      <p className="text-2xl font-bold text-white">
                        <AnimatedCounter target={10} suffix="+" />
                      </p>
                      <p className="text-xs text-zinc-500">Technologies</p>
                    </div>
                  </StaggerItem>
                </StaggerContainer>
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
            <MotionWrapper>
              <div className="mb-4 flex items-center gap-2">
                <div className="h-1 w-8 rounded-full bg-gradient-to-r from-blue-accent to-purple-accent" />
                <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
                  Portfolio
                </span>
              </div>
            </MotionWrapper>

            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              <AnimatedText text="Featured" />
              {" "}
              <AnimatedText text="Projects" delay={0.15} gradient />
            </h2>

            <MotionWrapper delay={0.2}>
              <p className="mb-12 max-w-lg text-base text-zinc-500">
                Hover on any project card for 1.5s and the AI Architect will surface deep
                technical insights. <span className="text-cyan-accent">Try it now!</span>
              </p>
            </MotionWrapper>

            <StaggerContainer className="grid gap-6 sm:grid-cols-2" staggerDelay={0.15}>
              {projects.map((project, index) => (
                <StaggerItem key={project.projectId}>
                  <ProjectCard
                    {...project}
                    index={index}
                    isActive={activeProjectId === project.projectId}
                    onHover={handleProjectHover}
                    onLeave={handleProjectLeave}
                  />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* ===== EXPERIENCE SECTION ===== */}
        <section id="experience" className="relative px-6 py-24">
          <div className="section-divider mb-24" />
          <div className="mx-auto max-w-6xl">
            <MotionWrapper>
              <div className="mb-4 flex items-center gap-2">
                <div className="h-1 w-8 rounded-full bg-gradient-to-r from-purple-accent to-pink-500" />
                <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
                  Career
                </span>
              </div>
            </MotionWrapper>

            <h2 className="mb-12 text-3xl font-bold text-white sm:text-4xl">
              <AnimatedText text="Work" />
              {" "}
              <AnimatedText text="Experience" delay={0.15} gradient />
            </h2>

            <ExperienceTimeline />
          </div>
        </section>

        {/* ===== CONTACT SECTION ===== */}
        <section id="contact" className="relative px-6 py-24">
          <div className="section-divider mb-24" />
          <div className="mx-auto max-w-2xl text-center">
            <MotionWrapper>
              <div className="mb-4 flex items-center justify-center gap-2">
                <div className="h-1 w-8 rounded-full bg-gradient-to-r from-cyan-accent to-blue-accent" />
                <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
                  Get In Touch
                </span>
                <div className="h-1 w-8 rounded-full bg-gradient-to-r from-blue-accent to-cyan-accent" />
              </div>
            </MotionWrapper>

            <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
              <AnimatedText text="Let's Build Something" />
              {" "}
              <AnimatedText text="Together" delay={0.3} gradient />
            </h2>

            <MotionWrapper delay={0.4}>
              <p className="mb-10 text-base text-zinc-400 leading-relaxed">
                I&apos;m currently open to new opportunities and interesting projects.
                Whether you have a question or just want to say hi, my inbox is always
                open.
              </p>
            </MotionWrapper>

            <MotionWrapper delay={0.5}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  className="rounded-full bg-gradient-to-r from-cyan-accent to-blue-accent px-10 text-base font-semibold text-white hover:opacity-90 transition-opacity border-0"
                  asChild
                >
                  <a href="mailto:brahmirajt@gmail.com">
                    Say Hello 👋
                  </a>
                </Button>
              </motion.div>
            </MotionWrapper>
          </div>
        </section>
        {/* ===== AI AGENT PANEL ===== */}
        <AgentPanel
          insight={insightData?.insight ?? null}
          techDetail={insightData?.techDetail ?? null}
          projectName={activeProject?.title ?? ""}
          isVisible={isVisible}
          isLoading={isLoading}
          onDismiss={dismiss}
        />
      </div>
    </div>
  );
}
