"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">

            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-[var(--accent)] opacity-20 blur-[100px]"></div>
            </div>

            <div className="container relative z-10 flex flex-col items-center text-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--get-started-border,rgba(255,255,255,0.1))] bg-[var(--get-started-bg,rgba(255,255,255,0.05))] backdrop-blur-sm"
                >
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
                    <span className="text-xs font-mono tracking-wide text-[var(--text-secondary)]">AVAILABLE FOR HIRE</span>
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 cinematic-text"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    Ctrl+Alt+<span className="text-[var(--accent)]">Insight</span>
                    <br />
                    <span className="text-3xl md:text-5xl lg:text-6xl text-[var(--text-secondary)] font-medium mt-2 block">
                        Your Data Problem Solver
                    </span>
                </motion.h1>

                <motion.p
                    className="max-w-2xl text-lg md:text-xl text-[var(--text-tertiary)] mb-10 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    Transforming raw data into meaningful insights using SQL, Python, Power BI, and business-driven analytics.
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <Link href="#projects">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-[var(--accent)] text-white rounded-lg font-semibold flex items-center gap-2 group shadow-[0_0_20px_var(--accent-glow)] hover:shadow-[0_0_40px_var(--accent-glow)] transition-shadow"
                            data-hover
                        >
                            View Projects
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                    </Link>

                    <Link href="#contact">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-transparent border border-[var(--border-color)] text-[var(--text-primary)] rounded-lg font-semibold hover:bg-[var(--bg-secondary)] transition-colors"
                            data-hover
                        >
                            Contact Me
                        </motion.button>
                    </Link>
                </motion.div>
            </div>

            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[var(--text-tertiary)] animate-bounce"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <ChevronDown size={24} />
            </motion.div>
        </section>
    );
}
