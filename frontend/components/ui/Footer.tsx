"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Github, Linkedin, Mail } from "lucide-react";

const socialLinks = [
    {
        label: "GitHub",
        href: "https://github.com/Brahmiraj-Tharmapalan",
        icon: Github,
    },
    {
        label: "LinkedIn",
        href: "https://linkedin.com/in/brahmiraj-tharmapalan",
        icon: Linkedin,
    },
    {
        label: "Email",
        href: "mailto:brahmirajt@gmail.com",
        icon: Mail,
    },
];

export default function Footer() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    return (
        <motion.footer
            ref={ref}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="border-t border-white/5 bg-background"
        >
            <div className="mx-auto max-w-6xl px-6 py-12">
                <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
                    {/* Logo & tagline */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-center md:text-left"
                    >
                        <div className="flex items-center justify-center gap-2 md:justify-start">
                            <div className="relative h-8 w-8 overflow-hidden rounded-lg">
                                <Image
                                    src="/assets/logo.png"
                                    alt="Brahmiraj Logo"
                                    fill
                                    className="object-cover"
                                    sizes="32px"
                                />
                            </div>
                            <span className="text-lg font-semibold text-white">
                                Brahmiraj Tharmapalan
                            </span>
                        </div>
                        <p className="mt-2 text-sm text-zinc-500">
                            Full Stack Software Engineer · Colombo, Sri Lanka
                        </p>
                    </motion.div>

                    {/* Social Links */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map((link, i) => (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={link.label}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{
                                    delay: 0.2 + i * 0.1,
                                    type: "spring",
                                    stiffness: 200,
                                    damping: 15,
                                }}
                                whileHover={{
                                    scale: 1.15,
                                    borderColor: "rgba(6, 182, 212, 0.5)",
                                    color: "#06b6d4",
                                    boxShadow: "0 0 12px rgba(6, 182, 212, 0.2)",
                                }}
                                whileTap={{ scale: 0.95 }}
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors"
                            >
                                <link.icon className="h-4 w-4" />
                            </motion.a>
                        ))}
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="section-divider mt-8" />
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5, duration: 0.4 }}
                    className="mt-6 flex items-center justify-center text-xs text-zinc-600"
                >
                    <p>© {new Date().getFullYear()} Brahmiraj Tharmapalan. All rights reserved.</p>
                </motion.div>
            </div>
        </motion.footer>
    );
}
