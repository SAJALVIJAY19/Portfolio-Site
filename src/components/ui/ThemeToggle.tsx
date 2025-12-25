"use client";

import React from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="relative p-3 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Toggle Theme"
            data-hover // Trigger custom cursor 
        >
            <div className="relative w-8 h-8 overflow-hidden">
                <motion.div
                    animate={{
                        y: theme === "dark" ? -40 : 0,
                        opacity: theme === "dark" ? 0 : 1,
                    }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 flex items-center justify-center text-yellow-500"
                >
                    <Sun size={28} />
                </motion.div>

                <motion.div
                    animate={{
                        y: theme === "dark" ? 0 : 40,
                        opacity: theme === "dark" ? 1 : 0,
                    }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 flex items-center justify-center text-blue-300" // Light blue moon for dark mode
                >
                    <Moon size={28} />
                </motion.div>
            </div>
        </button>
    );
}
