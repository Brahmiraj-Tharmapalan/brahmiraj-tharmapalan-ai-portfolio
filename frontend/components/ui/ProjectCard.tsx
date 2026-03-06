"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
    projectId: string;
    title: string;
    company: string;
    description: string;
    tags: string[];
    icon: string;
    image?: string;
    index: number;
    isActive?: boolean;
    onHover?: (projectId: string) => void;
    onLeave?: (projectId: string) => void;
}

export default function ProjectCard({
    projectId,
    title,
    company,
    description,
    tags,
    icon,
    image,
    isActive = false,
    onHover,
    onLeave,
}: ProjectCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
        stiffness: 200,
        damping: 25,
    });
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
        stiffness: 200,
        damping: 25,
    });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        mouseX.set(x);
        mouseY.set(y);
    };

    const handleMouseEnter = () => {
        setIsHovered(true);
        onHover?.(projectId);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
        setIsHovered(false);
        onLeave?.(projectId);
    };

    return (
        <motion.div
            ref={cardRef}
            data-project-id={projectId}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className="group relative rounded-2xl"
        >
            {/* Animated gradient border */}
            <motion.div
                className="absolute -inset-px rounded-2xl z-0"
                style={{
                    background: "linear-gradient(135deg, #06b6d4, #3b82f6, #a855f7)",
                }}
                animate={{ opacity: isActive ? 1 : isHovered ? 0.6 : 0 }}
                transition={{ duration: 0.4 }}
            />

            {/* Subtle ambient glow */}
            <motion.div
                className="absolute -inset-6 rounded-3xl z-0 pointer-events-none"
                animate={{
                    opacity: isHovered ? 1 : 0,
                    background: isHovered
                        ? "radial-gradient(ellipse at center, rgba(6, 182, 212, 0.06), transparent 70%)"
                        : "none",
                }}
                transition={{ duration: 0.5 }}
            />

            {/* Card body */}
            <div className="relative z-10 flex flex-col rounded-2xl border border-white/[0.06] bg-zinc-950/80 backdrop-blur-md overflow-hidden transition-colors duration-300 group-hover:border-white/[0.1]">
                {/* Screenshot area */}
                {image && (
                    <div className="relative h-48 w-full overflow-hidden">
                        <Image
                            src={image}
                            alt={`${title} screenshot`}
                            fill
                            className="object-cover object-top transition-transform duration-700 ease-out"
                            style={{ transform: isHovered ? "scale(1.08)" : "scale(1)" }}
                            sizes="(max-width: 640px) 100vw, 50vw"
                        />
                        {/* Multi-layer gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                        {/* Floating company pill on image */}
                        <motion.div
                            className="absolute top-3 left-3"
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-[11px] font-medium text-zinc-300 backdrop-blur-md border border-white/[0.08]">
                                <span className="text-base leading-none">{icon}</span>
                                {company}
                            </span>
                        </motion.div>

                        {/* AI insight pulse indicator */}
                        <div className="absolute top-3 right-3">
                            <motion.div
                                className="flex h-6 w-6 items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/[0.08]"
                                title="AI insights available — hover to reveal"
                            >
                                <motion.div
                                    className="h-2 w-2 rounded-full bg-cyan-400"
                                    animate={{
                                        boxShadow: [
                                            "0 0 0 0 rgba(34, 211, 238, 0.4)",
                                            "0 0 0 6px rgba(34, 211, 238, 0)",
                                        ],
                                    }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                />
                            </motion.div>
                        </div>
                    </div>
                )}

                {/* Content area */}
                <div className="flex flex-1 flex-col p-5 pt-4">
                    {/* Title row */}
                    <div className="mb-3 flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                            <h3 className="text-[17px] font-semibold text-white leading-snug tracking-tight">
                                {title}
                            </h3>
                            {!image && (
                                <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500">
                                    <span className="text-sm">{icon}</span>
                                    {company}
                                </p>
                            )}
                        </div>
                        <motion.div
                            className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-zinc-500 transition-colors duration-300 group-hover:border-cyan-500/30 group-hover:text-cyan-400"
                            animate={{ rotate: isHovered ? 0 : -45 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </motion.div>
                    </div>

                    {/* Description */}
                    <p className="mb-4 text-[13px] leading-relaxed text-zinc-400 line-clamp-3">
                        {description}
                    </p>

                    {/* Tags */}
                    <div className="mt-auto flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                            <Badge
                                key={tag}
                                variant="secondary"
                                className="border border-white/[0.06] bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-normal text-zinc-500 transition-colors duration-300 group-hover:text-zinc-300 group-hover:border-white/[0.1]"
                            >
                                {tag}
                            </Badge>
                        ))}
                    </div>
                </div>

                {/* Shine sweep on hover */}
                <motion.div
                    className="absolute inset-0 z-20 pointer-events-none"
                    animate={{
                        backgroundImage: isHovered
                            ? "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.02) 42%, rgba(255,255,255,0.04) 48%, rgba(255,255,255,0.02) 54%, transparent 60%)"
                            : "none",
                        backgroundPosition: isHovered ? "200% 0" : "-100% 0",
                        backgroundSize: "200% 100%",
                    }}
                    transition={{ duration: 0.8 }}
                />
            </div>
        </motion.div>
    );
}
