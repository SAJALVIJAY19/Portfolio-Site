"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Database, TrendingUp } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-32 relative overflow-hidden">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="grid lg:grid-cols-2 gap-16 items-center"
                >
                    {/* Text Content */}
                    <div className="space-y-8">
                        <h2 className="text-4xl md:text-5xl font-bold cinematic-text">
                            Beyond the <span className="text-[var(--accent)]">Numbers</span>.
                        </h2>
                        <div className="space-y-6 text-lg text-[var(--text-secondary)] leading-relaxed">
                            <p>
                                I am a Data Analyst driven by the pursuit of actionable truth.
                                In a world drowning in noise, I build the systems that filter technology into clarity.
                            </p>
                            <p>
                                My approach isn't just about writing SQL queries or building dashboards—it's about
                                <span className="text-[var(--text-primary)] font-semibold mx-1">solving business problems</span>.
                                Whether it's predicting customer churn or visualizing transaction anomalies,
                                I bridge the gap between raw data and strategic decisions.
                            </p>
                            <p>
                                I don't rely on academic theories alone. I build, I test, and I optimize.
                            </p>
                        </div>
                    </div>

                    {/* Visual / Cards */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-[var(--accent)] blur-[120px] opacity-10 rounded-full" />
                        <div className="grid gap-6 relative z-10">

                            {[
                                { icon: Database, title: "Data Architecture", desc: "Structuring chaos into queried logic." },
                                { icon: TrendingUp, title: "Business Intelligence", desc: "Turning metrics into money." },
                                { icon: Code2, title: "Automated Insights", desc: "Python & SQL workflows." },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ x: 50, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.2 }}
                                    whileHover={{ x: -10, backgroundColor: "var(--bg-secondary)" }}
                                    className="glass-panel p-6 rounded-xl flex items-center gap-6 cursor-default transition-colors"
                                >
                                    <div className="p-4 rounded-lg bg-[var(--bg-primary)] text-[var(--accent)]">
                                        <item.icon size={28} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold">{item.title}</h3>
                                        <p className="text-[var(--text-tertiary)] text-sm">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}

                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
