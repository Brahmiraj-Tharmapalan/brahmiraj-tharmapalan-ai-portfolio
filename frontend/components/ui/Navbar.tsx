"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "glass shadow-lg shadow-black/10"
                    : "bg-transparent"
                }`}
        >
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                {/* Logo */}
                <a href="#" className="group flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-accent to-blue-accent text-sm font-bold text-white transition-transform duration-300 group-hover:scale-110">
                        BT
                    </div>
                    <span className="hidden text-lg font-semibold text-white sm:block">
                        Brahmiraj
                    </span>
                </a>

                {/* Desktop Links */}
                <ul className="hidden items-center gap-1 md:flex">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-400 transition-colors duration-300 hover:bg-white/5 hover:text-white"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li className="ml-3">
                        <Button
                            size="sm"
                            className="rounded-full bg-gradient-to-r from-cyan-accent to-blue-accent text-sm font-semibold text-white hover:opacity-90 transition-opacity border-0"
                        >
                            Resume
                        </Button>
                    </li>
                </ul>

                {/* Mobile Menu */}
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild className="md:hidden">
                        <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="glass border-white/5 w-72">
                        <SheetTitle className="text-white">Navigation</SheetTitle>
                        <nav className="mt-8 flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className="rounded-lg px-4 py-3 text-base font-medium text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <div className="mt-4 px-4">
                                <Button className="w-full rounded-full bg-gradient-to-r from-cyan-accent to-blue-accent font-semibold text-white border-0">
                                    Resume
                                </Button>
                            </div>
                        </nav>
                    </SheetContent>
                </Sheet>
            </nav>
        </header>
    );
}
