"use client";

import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

const socials = [
    { icon: Github, href: "https://github.com/SAJALVIJAY19", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/sajal-vijay-6823b7295/", label: "LinkedIn" },
    { icon: Mail, href: "mailto:sajalvijay10@gmail.com", label: "Email" },
];

export default function Footer() {
    return (
        <footer className="py-12 border-t border-[var(--border-color)] bg-[var(--bg-primary)]">
            <div className="container flex flex-col md:flex-row items-center justify-between gap-6">

                <div className="flex flex-col items-center md:items-start gap-2">
                    <span className="text-xl font-bold tracking-tighter">Sajal Vijayvargiya<span className="text-[var(--accent)]">.</span></span>
                    <p className="text-sm text-[var(--text-tertiary)]">© {new Date().getFullYear()} Sajal Vijayvargiya. All rights reserved.</p>
                </div>

                <div className="flex items-center gap-6">
                    {socials.map((social, i) => (
                        <Link
                            key={i}
                            href={social.href}
                            target="_blank"
                            className="p-3 rounded-full bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-white hover:bg-[var(--accent)] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_var(--accent-glow)]"
                            aria-label={social.label}
                            data-hover
                        >
                            <social.icon size={20} />
                        </Link>
                    ))}
                </div>
            </div>
        </footer>
    );
}
