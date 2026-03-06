"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface SkillCategory {
    label: string;
    skills: string[];
    color: string;
}

const skillCategories: SkillCategory[] = [
    {
        label: "Languages",
        color: "from-cyan-500 to-cyan-400",
        skills: ["JavaScript", "TypeScript", "Python"],
    },
    {
        label: "Frontend",
        color: "from-blue-500 to-blue-400",
        skills: ["React", "Next.js", "Redux", "Tailwind CSS", "Material UI", "Shadcn UI"],
    },
    {
        label: "Backend",
        color: "from-purple-500 to-purple-400",
        skills: ["Node.js", "Express.js", "NestJS", "Django", "FastAPI"],
    },
    {
        label: "APIs & Messaging",
        color: "from-pink-500 to-pink-400",
        skills: ["REST", "gRPC", "RabbitMQ"],
    },
    {
        label: "Cloud & DevOps",
        color: "from-orange-500 to-orange-400",
        skills: ["AWS", "Docker", "CI/CD", "Vercel", "Fastly"],
    },
    {
        label: "Databases",
        color: "from-green-500 to-green-400",
        skills: ["PostgreSQL", "MongoDB", "MSSQL", "Redis"],
    },
    {
        label: "Tools & Practices",
        color: "from-yellow-500 to-yellow-400",
        skills: ["Git", "Jira", "Monorepo", "Clean Architecture", "Agile"],
    },
];

export default function SkillBadge() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    return (
        <motion.div
            ref={ref}
            className="space-y-6"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
                hidden: {},
                visible: {
                    transition: { staggerChildren: 0.12 },
                },
            }}
        >
            {skillCategories.map((category) => (
                <motion.div
                    key={category.label}
                    variants={{
                        hidden: { opacity: 0, x: 30 },
                        visible: {
                            opacity: 1,
                            x: 0,
                            transition: { duration: 0.4, ease: "easeOut" },
                        },
                    }}
                >
                    <div className="mb-3 flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${category.color}`} />
                        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                            {category.label}
                        </span>
                    </div>
                    <motion.div
                        className="flex flex-wrap gap-2"
                        variants={{
                            hidden: {},
                            visible: {
                                transition: { staggerChildren: 0.04 },
                            },
                        }}
                    >
                        {category.skills.map((skill) => (
                            <motion.div
                                key={skill}
                                variants={{
                                    hidden: { opacity: 0, scale: 0.7, filter: "blur(4px)" },
                                    visible: {
                                        opacity: 1,
                                        scale: 1,
                                        filter: "blur(0px)",
                                        transition: { duration: 0.3 },
                                    },
                                }}
                                whileHover={{
                                    scale: 1.08,
                                    transition: { duration: 0.2 },
                                }}
                            >
                                <Badge
                                    variant="outline"
                                    className="skill-glow border-white/10 bg-white/[0.03] px-3 py-1 text-sm font-normal text-zinc-300 hover:text-white cursor-default"
                                >
                                    {skill}
                                </Badge>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            ))}
        </motion.div>
    );
}
