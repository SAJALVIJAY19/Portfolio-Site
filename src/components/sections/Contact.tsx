"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";
import Link from "next/link";

const socials = [
    {
        icon: Github,
        href: "https://github.com/SAJALVIJAY19",
        label: "GitHub",
        color: "group-hover:text-white"
    },
    {
        icon: Linkedin,
        href: "https://www.linkedin.com/in/sajal-vijay-6823b7295/",
        label: "LinkedIn",
        color: "group-hover:text-[#0077b5]"
    },
    {
        icon: Mail,
        href: "mailto:sajalvijay10@gmail.com",
        label: "Email",
        color: "group-hover:text-red-500"
    },
    {
        icon: Instagram,
        href: "https://www.instagram.com/the__vj.__/?next=%2F&hl=en",
        label: "Instagram",
        color: "group-hover:text-[#E1306C]"
    },
];

export default function Contact() {
    return (
        <section id="contact" className="py-32 relative">
            <div className="container max-w-4xl px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="glass-panel p-8 md:p-12 rounded-3xl border border-[var(--border-color)] text-center relative overflow-hidden"
                >
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's <span className="text-[var(--accent)]">Connect</span></h2>
                        <p className="text-[var(--text-secondary)] text-lg">
                            Have an opportunity or idea? I'm ready to listen.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                        {socials.map((social, index) => (
                            <Link
                                key={index}
                                href={social.href}
                                target="_blank"
                                className="group flex flex-col items-center gap-4"
                            >
                                <div className="w-24 h-24 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]/10 transition-all duration-300 flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_var(--accent-glow)] group-hover:-translate-y-2">
                                    <social.icon size={36} className={`text-[var(--text-secondary)] ${social.color} transition-colors`} />
                                </div>
                                <span className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors opacity-80 group-hover:opacity-100">
                                    {social.label}
                                </span>
                            </Link>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
