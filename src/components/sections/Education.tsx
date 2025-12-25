"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";

const educationData = [
    {
        degree: "Bachelor of Technology (CSE)",
        school: "Jaypee University of Engineering and Technology",
        year: "2023 – 2027",
    },
    {
        degree: "Senior Secondary (12th Grade)",
        school: "Dilip Public Senior Secondary School, Kota",
        year: "2022 – 2023",
    },
    {
        degree: "Secondary (10th Grade)",
        school: "Arcadia Academy Senior Secondary School, Kota",
        year: "2020 – 2021",
    },
];

export default function Education() {
    return (
        <section id="education" className="py-24 bg-[var(--bg-secondary)]/30">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Education</h2>
                    <div className="h-1 w-20 bg-[var(--accent)] rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 mb-32">
                    {educationData.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="glass-panel p-8 rounded-2xl relative group overflow-hidden"
                            data-hover
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                <GraduationCap size={100} />
                            </div>

                            <div className="relative z-10">
                                <div className="inline-flex items-center gap-2 text-sm text-[var(--accent)] font-mono mb-4 bg-[var(--bg-primary)] px-3 py-1 rounded-full border border-[var(--border-color)]">
                                    <Calendar size={14} />
                                    {edu.year}
                                </div>
                                <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--accent)] transition-colors">
                                    {edu.degree}
                                </h3>
                                <p className="text-[var(--text-secondary)]">
                                    {edu.school}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Certifications Section */}
                <motion.div
                    id="certifications"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 pt-24 mt-12 border-t border-[var(--border-color)]/30"
                >
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">Certifications</h2>
                    <div className="h-1 w-20 bg-[var(--accent)] rounded-full" />
                </motion.div>

                <div className="grid gap-6">
                    {[
                        {
                            name: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
                            issuer: "Oracle",
                            desc: "Validated expertise in building, deploying, and managing machine learning models using Oracle Cloud Infrastructure."
                        },
                        {
                            name: "Google Cloud Data Analytics Certificate",
                            issuer: "Google",
                            desc: "Learning to derive insights from large datasets and create impactful data stories using Google Cloud tools."
                        },
                        {
                            name: "AWS Certified Cloud Practitioner",
                            issuer: "Amazon Web Services",
                            desc: "Demonstrated foundational knowledge of cloud computing concepts, security, pricing, and AWS core services."
                        }
                    ].map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-panel p-6 rounded-xl border border-[var(--border-color)] flex flex-col md:flex-row md:items-center gap-6 group hover:border-[var(--accent)]/50 transition-colors"
                        >
                            <div className="flex-1">
                                <h3 className="text-lg font-bold group-hover:text-[var(--accent)] transition-colors">{cert.name}</h3>
                                <div className="text-[var(--text-secondary)] font-mono text-sm mb-2">| {cert.issuer}</div>
                                <p className="text-sm text-[var(--text-tertiary)]">{cert.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
