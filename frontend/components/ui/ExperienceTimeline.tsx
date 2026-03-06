"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Briefcase } from "lucide-react";

interface Experience {
    title: string;
    company: string;
    location: string;
    period: string;
    highlights: string[];
    logo?: string;
}

const experiences: Experience[] = [
    {
        title: "Consultant Next.js Developer",
        company: "BCS Technology International",
        location: "Colombo, Sri Lanka",
        period: "Apr 2025 – Present",
        highlights: [
            "Developed a large-scale airline booking platform using Next.js with a monorepo micro-frontend architecture, integrated with Navitaire services.",
            "Implemented tab-based session management along with SSR and SSG to support independent multi-tab user flows with secure authentication.",
            "Designed and built backend microservices using Node.js, delivering secure REST/gRPC APIs with Redis caching and RabbitMQ messaging.",
            "Integrated CMS-driven content management and implemented AWS Cognito-based authentication for a fully utilized admin panel.",
        ],
    },
    {
        title: "Software Engineer",
        company: "Neuronic Systems",
        location: "Trincomalee, Sri Lanka",
        period: "May 2024 – Apr 2025",
        highlights: [
            "Developed backend services using Python (Django) and PostgreSQL for a pawning mobile application, implementing authentication, authorization, and core business workflows.",
            "Designed RESTful APIs consumed by mobile and web clients, ensuring data integrity and secure access.",
            "Built responsive web interfaces using Next.js and Tailwind CSS with a focus on performance and accessibility.",
        ],
        logo: "/neuronic.png",
    },
    {
        title: "Associate Software Engineer",
        company: "BotCalm",
        location: "Sri Lanka",
        period: "Sep 2023 – May 2024",
        highlights: [
            "Developed web applications using React, Redux, and Express.js, improving user experience and frontend performance.",
            "Built a secure Ethereum wallet browser extension supporting blockchain transactions and wallet interactions.",
        ],
        logo: "/botcalm.svg",
    },
    {
        title: "Software Engineer Intern",
        company: "Dockyard Total Solutions",
        location: "Colombo, Sri Lanka",
        period: "Mar 2023 – Sep 2023",
        highlights: [
            "Developed a role-based HR Management System using React, ASP.NET, and MSSQL with approval workflows.",
        ],
        logo: "/dts.png",
    },
];

function TimelineCard({ exp, index }: { exp: Experience; index: number }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(cardRef, { once: true, amount: 0.3 });

    return (
        <div
            ref={cardRef}
            className="relative"
        >
            <div
                className={`flex flex-col gap-4 md:flex-row md:gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
            >
                {/* Timeline dot */}
                <motion.div
                    className="absolute left-[12px] top-1 z-10 flex h-[16px] w-[16px] items-center justify-center rounded-full border-2 border-cyan-accent bg-background md:left-1/2 md:-translate-x-1/2"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{ duration: 0.4, delay: 0.2, type: "spring", stiffness: 200 }}
                >
                    <motion.div
                        className="h-2 w-2 rounded-full bg-cyan-accent"
                        animate={isInView ? {
                            boxShadow: [
                                "0 0 0 0 rgba(6, 182, 212, 0.3)",
                                "0 0 0 6px rgba(6, 182, 212, 0)",
                            ],
                        } : {}}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                </motion.div>

                {/* Content card */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: index % 2 === 0 ? -50 : 50,
                        filter: "blur(4px)",
                    }}
                    animate={isInView ? {
                        opacity: 1,
                        x: 0,
                        filter: "blur(0px)",
                    } : {}}
                    transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                    whileHover={{
                        borderColor: "rgba(255, 255, 255, 0.15)",
                        backgroundColor: "rgba(24, 24, 27, 0.8)",
                        transition: { duration: 0.2 },
                    }}
                    className={`ml-12 w-full rounded-xl border border-white/5 bg-card/50 p-5 backdrop-blur-sm md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                        }`}
                >
                    <div className="mb-3 flex items-start justify-between gap-2">
                        <div>
                            <h3 className="text-base font-semibold text-white">
                                {exp.title}
                            </h3>
                            <div className="mt-1 flex items-center gap-2">
                                {exp.logo ? (
                                    <div className="relative h-5 w-5 overflow-hidden rounded-full shrink-0">
                                        <Image
                                            src={exp.logo}
                                            alt={`${exp.company} logo`}
                                            fill
                                            className="object-cover"
                                            sizes="20px"
                                        />
                                    </div>
                                ) : (
                                    <Briefcase className="h-3 w-3 text-cyan-accent" />
                                )}
                                <span className="text-sm text-cyan-accent">
                                    {exp.company}
                                </span>
                            </div>
                            <p className="mt-0.5 text-xs text-zinc-500">
                                {exp.location}
                            </p>
                        </div>
                        <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-400">
                            {exp.period}
                        </span>
                    </div>

                    <motion.ul
                        className="space-y-2"
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: { staggerChildren: 0.08, delayChildren: 0.3 },
                            },
                        }}
                    >
                        {exp.highlights.map((highlight, hIndex) => (
                            <motion.li
                                key={hIndex}
                                variants={{
                                    hidden: { opacity: 0, x: -10 },
                                    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
                                }}
                                className="flex gap-2 text-sm leading-relaxed text-zinc-400"
                            >
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                                {highlight}
                            </motion.li>
                        ))}
                    </motion.ul>
                </motion.div>
            </div>
        </div>
    );
}

export default function ExperienceTimeline() {
    const timelineRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ["start 80%", "end 20%"],
    });

    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <div className="relative" ref={timelineRef}>
            {/* Static background line */}
            <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-white/5 md:left-1/2 md:-translate-x-1/2" />

            {/* Animated gradient line that draws on scroll */}
            <motion.div
                className="absolute left-[19px] top-0 w-[2px] timeline-line md:left-1/2 md:-translate-x-1/2"
                style={{ height: lineHeight }}
            />

            <div className="space-y-12">
                {experiences.map((exp, index) => (
                    <TimelineCard key={index} exp={exp} index={index} />
                ))}
            </div>
        </div>
    );
}
