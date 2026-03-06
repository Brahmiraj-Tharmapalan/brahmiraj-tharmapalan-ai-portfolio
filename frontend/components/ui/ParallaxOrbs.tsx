"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface Orb {
    id: number;
    x: string;
    y: string;
    size: number;
    color: string;
    duration: number;
}

const orbs: Orb[] = [
    { id: 1, x: "15%", y: "20%", size: 400, color: "rgba(6, 182, 212, 0.08)", duration: 20 },
    { id: 2, x: "75%", y: "60%", size: 350, color: "rgba(59, 130, 246, 0.06)", duration: 25 },
    { id: 3, x: "50%", y: "80%", size: 300, color: "rgba(168, 85, 247, 0.05)", duration: 22 },
    { id: 4, x: "85%", y: "15%", size: 250, color: "rgba(6, 182, 212, 0.04)", duration: 18 },
];

export default function ParallaxOrbs() {
    const [mounted, setMounted] = useState(false);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springX = useSpring(mouseX, { stiffness: 30, damping: 30 });
    const springY = useSpring(mouseY, { stiffness: 30, damping: 30 });

    useEffect(() => {
        setMounted(true);
        const handleMouseMove = (e: MouseEvent) => {
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            mouseX.set((e.clientX - centerX) / centerX * 30);
            mouseY.set((e.clientY - centerY) / centerY * 30);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    if (!mounted) return null;

    return (
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
            {orbs.map((orb) => (
                <motion.div
                    key={orb.id}
                    className="absolute rounded-full"
                    style={{
                        left: orb.x,
                        top: orb.y,
                        width: orb.size,
                        height: orb.size,
                        background: `radial-gradient(circle, ${orb.color}, transparent 70%)`,
                        x: springX,
                        y: springY,
                        translateX: "-50%",
                        translateY: "-50%",
                    }}
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.6, 1, 0.6],
                    }}
                    transition={{
                        duration: orb.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* Floating particles */}
            {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                    key={`particle-${i}`}
                    className="absolute h-1 w-1 rounded-full bg-white/10"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0, 0.6, 0],
                    }}
                    transition={{
                        duration: 3 + Math.random() * 4,
                        repeat: Infinity,
                        delay: Math.random() * 5,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
}
