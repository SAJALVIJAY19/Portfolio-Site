"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const projects = [
    {
        title: "Digital Banking Intelligence",
        subtitle: "Customer Churn & Engagement Analysis",
        problem: "High customer churn rates were impacting revenue stability, with no clear indicators of why users were leaving.",
        insight: "Identified a 20% churn risk segment among users with inactive transaction periods > 30 days. Recommended targeted re-engagement campaigns.",

        links: {
            github: "https://github.com/SAJALVIJAY19/Data-Analytics-Projects/tree/aeb4a331c06c2a10f0afa36521af9285737d90fe/Digital%20Banking%20Intelligence",
            demo: "#"
        }
    },
    {
        title: "Credit Card Transaction Analysis",
        subtitle: "Financial Behavior Dashboard",
        problem: "Stakeholders lacked visibility into spending patterns and fraud indicators across different customer demographics.",
        insight: "Developed a comprehensive Power BI dashboard revealing a 15% spend drop in Q3, correlated with specific reward policy changes.",

        links: {
            github: "https://github.com/SAJALVIJAY19/PowerBI-Projects/tree/0b25febaf59a1034112e94be65f2a0bbde5e0997/Credit%20Card%20Analysis",
            demo: "#"
        }
    },
    {
        title: "E-Commerce Sales Analytics",
        subtitle: "Revenue Optimization System",
        problem: "Inventory mismanagement and unclear regional sales performance led to lost revenue opportunities.",
        insight: "Optimized stock levels by analyzing seasonal trends, reducing overstock costs by 12% and identifying top regional markets.",

        links: {
            github: "https://github.com/SAJALVIJAY19/SQL-Projects/tree/218d6990793619570b4a7e47213398fc7649e3d4/E-Commerce_Sales_Intelligence",
            demo: "#"
        }
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-32 bg-[var(--bg-secondary)]/50 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[var(--bg-secondary)] to-transparent pointer-events-none" />

            <div className="container relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Selected <span className="text-[var(--accent)]">Work</span></h2>
                        <p className="text-[var(--text-secondary)] text-lg">
                            Real-world problems. Data-driven solutions. Here is how I apply my skills to create business value.
                        </p>
                    </div>

                    <Link href="https://github.com/SAJALVIJAY19" target="_blank" className="flex items-center gap-2 px-6 py-3 rounded-lg border border-[var(--border-color)] hover:border-[var(--accent)] hover:bg-[var(--accent)]/10 text-[var(--accent)] hover:text-[var(--accent)] transition-all group">
                        <span className="font-mono font-bold">View GitHub</span>
                        <ArrowUpRight size={20} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

                <div className="space-y-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl -z-10 blur-xl" />

                            <div className="glass-panel p-8 md:p-12 rounded-3xl border border-[var(--border-color)] group-hover:border-[var(--accent)]/50 transition-colors flex flex-col lg:flex-row gap-12 relative overflow-hidden">

                                {/* Content */}
                                <div className="flex-1 space-y-6">
                                    <div className="space-y-2 text-center">
                                        <h3 className="text-3xl font-bold">{project.title}</h3>
                                        <p className="text-[var(--accent)] font-mono text-sm tracking-wide">{project.subtitle}</p>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-8 py-6 border-y border-[var(--border-color)]/50">
                                        <div>
                                            <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-2 uppercase tracking-wider">Business Problem</h4>
                                            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{project.problem}</p>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-2 uppercase tracking-wider">Key Insight</h4>
                                            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{project.insight}</p>
                                        </div>
                                    </div>



                                    <div className="flex gap-4 pt-4">
                                        <Link href={project.links.github} target="_blank">
                                            <button className="px-6 py-3 rounded-lg bg-red-600 text-white font-bold flex items-center gap-2 hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl">
                                                <Github size={18} />
                                                View Code
                                            </button>
                                        </Link>
                                        {/* Add Dashboard link if exists, using placeholder for now */}
                                        {/* <button className="px-6 py-3 rounded-lg border border-[var(--border-color)] hover:bg-[var(--bg-secondary)] transition-colors flex items-center gap-2" data-hover>
                       Dashboard <ExternalLink size={18} />
                    </button> */}
                                    </div>
                                </div>

                                {/* Decorative / Image Area Side (Abstract visual if no image) */}
                                <div className="hidden lg:block w-1/3 relative min-h-[300px] bg-[var(--bg-primary)]/50 rounded-2xl overflow-hidden border border-[var(--border-color)]/50 shadow-inner group-hover:shadow-[0_0_50px_rgba(var(--accent-rgb),0.1)] transition-shadow">
                                    {/* Abstract Data Visual */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-30">
                                        <div className="w-full h-full p-8 grid grid-cols-4 gap-2 animate-pulse">
                                            {Array.from({ length: 16 }).map((_, i) => (
                                                <div key={i} className="bg-[var(--accent)] rounded-sm opacity-20" style={{ height: Math.random() * 100 + '%' }}></div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="absolute bottom-6 left-6 right-6">
                                        <div className="text-xs font-mono text-[var(--accent)] mb-1">PROJECT_STATUS: COMPLETED</div>
                                        <div className="h-1 w-full bg-[var(--border-color)] rounded-full overflow-hidden">
                                            <div className="h-full bg-[var(--success)] w-full" />
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
