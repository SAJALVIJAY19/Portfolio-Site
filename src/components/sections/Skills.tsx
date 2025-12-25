"use client";

import React from "react";
import { motion } from "framer-motion";
import { Database, Binary, BarChart3, Sigma, Cloud, Terminal } from "lucide-react";

const skillCategories = [
    {
        category: "Data Analytics & SQL",
        icon: Database,
        description: "Extracting truth from structured chaos.",
        tech: ["Advanced SQL", "PostgreSQL", "Data Warehousing", "ETL Pipelines"]
    },
    {
        category: "Python & ML",
        icon: Binary,
        description: "Automating logic and predicting futures.",
        tech: ["Python", "Pandas & NumPy", "Scikit-Learn", "Automation Scripts"]
    },
    {
        category: "Visualization & BI",
        icon: BarChart3,
        description: "Turning rows and columns into stories.",
        tech: ["Power BI", "Tableau", "DAX", "Interactive Dashboards"]
    },
    {
        category: "Statistics",
        icon: Sigma,
        description: "Testing hypotheses with rigor.",
        tech: ["Hypothesis Testing", "A/B Testing", "Probability", "Regression Analysis"]
    },
    {
        category: "Databases & Cloud",
        icon: Cloud,
        description: "Scalable storage and accessible data.",
        tech: ["PostgreSQL", "AWS", "MySQL", "Cloud Storage"]
    },
    {
        category: "Tools & Platforms",
        icon: Terminal,
        description: "The ecosystem of a modern analyst.",
        tech: ["Git & GitHub", "Excel (Advanced)", "Jupyter", "VS Code"]
    },
];

export default function Skills() {
    return (
        <section id="skills" className="py-32 relative">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center md:text-left"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Technical <span className="text-[var(--accent)]">Arsenal</span></h2>
                    <p className="max-w-xl text-[var(--text-secondary)] text-lg">
                        Tools are just the means. The goal is clarity. Here is the stack I use to solve problems.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5, borderColor: "var(--accent)" }}
                            className="glass-panel p-6 rounded-xl border border-[var(--border-color)] group hover:shadow-[0_0_30px_rgba(var(--accent-rgb),0.1)] transition-all duration-300"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-[var(--bg-secondary)] rounded-lg text-[var(--accent)] group-hover:scale-110 transition-transform">
                                    <skill.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold">{skill.category}</h3>
                            </div>

                            <p className="text-sm text-[var(--text-tertiary)] mb-6 italic">"{skill.description}"</p>

                            <div className="flex flex-wrap gap-2">
                                {skill.tech.map((t, i) => (
                                    <span
                                        key={i}
                                        className="text-xs font-mono px-2 py-1 bg-[var(--bg-secondary)] text-[var(--text-secondary)] rounded border border-[var(--border-color)] group-hover:border-[var(--accent)]/30 transition-colors"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
