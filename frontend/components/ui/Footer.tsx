import { Github, Linkedin, Mail, Heart } from "lucide-react";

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
    return (
        <footer className="border-t border-white/5 bg-background">
            <div className="mx-auto max-w-6xl px-6 py-12">
                <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
                    {/* Logo & tagline */}
                    <div className="text-center md:text-left">
                        <div className="flex items-center justify-center gap-2 md:justify-start">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-accent to-blue-accent text-xs font-bold text-white">
                                BT
                            </div>
                            <span className="text-lg font-semibold text-white">
                                Brahmiraj Tharmapalan
                            </span>
                        </div>
                        <p className="mt-2 text-sm text-zinc-500">
                            Full Stack Software Engineer · Colombo, Sri Lanka
                        </p>
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={link.label}
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 hover:border-cyan-accent/50 hover:text-cyan-accent hover:shadow-[0_0_12px_rgba(6,182,212,0.2)]"
                            >
                                <link.icon className="h-4 w-4" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="section-divider mt-8" />
                <div className="mt-6 flex flex-col items-center gap-2 text-center text-xs text-zinc-600 sm:flex-row sm:justify-between">
                    <p>© {new Date().getFullYear()} Brahmiraj Tharmapalan. All rights reserved.</p>
                    <p className="flex items-center gap-1">
                        Built with <Heart className="h-3 w-3 text-red-500" /> using Next.js & AI
                    </p>
                </div>
            </div>
        </footer>
    );
}
