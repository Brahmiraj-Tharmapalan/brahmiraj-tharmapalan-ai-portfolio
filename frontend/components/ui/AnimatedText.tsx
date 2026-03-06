"use client";

import { motion, type Variants } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

interface AnimatedTextProps {
    text: string;
    className?: string;
    delay?: number;
    once?: boolean;
    type?: "words" | "chars";
    gradient?: boolean;
}

export default function AnimatedText({
    text,
    className = "",
    delay = 0,
    once = true,
    type = "words",
    gradient = false,
}: AnimatedTextProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once, amount: 0.5 });

    const units = type === "words" ? text.split(" ") : text.split("");

    const containerVariants: Variants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: type === "words" ? 0.08 : 0.03,
                delayChildren: delay,
            },
        },
    };

    const unitVariants: Variants = {
        hidden: {
            opacity: 0,
            y: 20,
            filter: "blur(8px)",
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: {
                duration: 0.4,
                ease: [0.25, 0.1, 0.25, 1],
            },
        },
    };

    return (
        <motion.span
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className={`inline-flex flex-wrap ${className}`}
            aria-label={text}
        >
            {units.map((unit, i) => (
                <motion.span
                    key={`${unit}-${i}`}
                    variants={unitVariants}
                    className={`inline-block ${gradient ? "gradient-text" : ""} ${type === "words" ? "mr-[0.25em]" : ""
                        }`}
                >
                    {unit === " " ? "\u00A0" : unit}
                </motion.span>
            ))}
        </motion.span>
    );
}

/* Animated counter that counts up from 0 */
interface CounterProps {
    target: number;
    suffix?: string;
    className?: string;
    duration?: number;
}

export function AnimatedCounter({
    target,
    suffix = "",
    className = "",
    duration = 2,
}: CounterProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });

    return (
        <span ref={ref} className={className}>
            {isInView ? (
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    <motion.span
                        initial={0}
                        animate={target}
                        transition={{ duration, ease: "easeOut" }}
                        onUpdate={(latest) => {
                            if (ref.current) {
                                ref.current.textContent = `${Math.round(latest as number)}${suffix}`;
                            }
                        }}
                    />
                </motion.span>
            ) : (
                `0${suffix}`
            )}
        </span>
    );
}
