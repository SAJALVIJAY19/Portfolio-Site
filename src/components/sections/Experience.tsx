"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Briefcase } from "lucide-react";

const experiences = [
    // Placeholder for future experience
    {
        role: "AI & Data Analytics Internship",
        company: "AICTE, Shell India & Edunet Foundation",
        period: "July 2025 – August 2025",
        desc: "Completed a 4-week virtual internship focused on AI/Data Analytics (Green Skills). Gained exposure to analytics workflows and sustainability projects. Delivered a mini-project on environmental analytics using Shell's real-world data.",
        type: "experience"
    }
];

export default function Experience() {
    return (
        <section id="experience" className="py-20 relative">
            <div className="container max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-4xl font-bold mb-4">Experience</h2>
                </motion.div>

                <div className="relative border-l-2 border-[var(--border-color)] ml-4 md:ml-12 space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-8 md:pl-12"
                        >
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[var(--bg-primary)] border-2 border-[var(--accent)]" />

                            <div className="glass-panel p-6 rounded-xl hover:border-[var(--accent)]/50 transition-colors">
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                                    <h3 className="text-xl font-bold flex items-center gap-2">
                                        {exp.type === 'experience' ? <Briefcase size={18} className="text-[var(--accent)]" /> : <Award size={18} className="text-[var(--accent)]" />}
                                        {exp.role}
                                    </h3>
                                    <span className="text-sm font-mono text-[var(--text-tertiary)] bg-[var(--bg-secondary)] px-2 py-1 rounded">
                                        {exp.period}
                                    </span>
                                </div>
                                <p className="text-lg font-medium text-[var(--text-secondary)] mb-2">{exp.company}</p>
                                <p className="text-[var(--text-tertiary)]">{exp.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
