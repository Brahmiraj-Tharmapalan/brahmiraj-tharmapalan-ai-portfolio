"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

type Direction = "up" | "down" | "left" | "right";

interface MotionWrapperProps {
    children: React.ReactNode;
    className?: string;
    direction?: Direction;
    delay?: number;
    duration?: number;
    once?: boolean;
    amount?: number;
}

const directionMap: Record<Direction, { x: number; y: number }> = {
    up: { x: 0, y: 40 },
    down: { x: 0, y: -40 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
};

export default function MotionWrapper({
    children,
    className = "",
    direction = "up",
    delay = 0,
    duration = 0.6,
    once = true,
    amount = 0.2,
}: MotionWrapperProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once, amount });

    const offset = directionMap[direction];

    const variants: Variants = {
        hidden: {
            opacity: 0,
            x: offset.x,
            y: offset.y,
            filter: "blur(4px)",
        },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            filter: "blur(0px)",
            transition: {
                duration,
                delay,
                ease: [0.25, 0.1, 0.25, 1],
            },
        },
    };

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={variants}
            className={className}
        >
            {children}
        </motion.div>
    );
}

/* Stagger container - wraps children that animate in sequence */
interface StaggerContainerProps {
    children: React.ReactNode;
    className?: string;
    staggerDelay?: number;
    once?: boolean;
    amount?: number;
}

export function StaggerContainer({
    children,
    className = "",
    staggerDelay = 0.1,
    once = true,
    amount = 0.2,
}: StaggerContainerProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once, amount });

    const containerVariants: Variants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: staggerDelay,
                delayChildren: 0.1,
            },
        },
    };

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className={className}
        >
            {children}
        </motion.div>
    );
}

/* Stagger child - must be used inside StaggerContainer */
interface StaggerItemProps {
    children: React.ReactNode;
    className?: string;
    direction?: Direction;
}

export function StaggerItem({
    children,
    className = "",
    direction = "up",
}: StaggerItemProps) {
    const offset = directionMap[direction];

    const itemVariants: Variants = {
        hidden: {
            opacity: 0,
            x: offset.x,
            y: offset.y,
            filter: "blur(4px)",
        },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            filter: "blur(0px)",
            transition: {
                duration: 0.5,
                ease: [0.25, 0.1, 0.25, 1],
            },
        },
    };

    return (
        <motion.div variants={itemVariants} className={className}>
            {children}
        </motion.div>
    );
}
