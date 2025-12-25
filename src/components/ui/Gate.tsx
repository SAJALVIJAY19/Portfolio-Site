"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Gate() {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const visited = sessionStorage.getItem("hasVisited");
        if (visited) {
            setIsVisible(false);
        } else {
            // Prevent scrolling while gate is active
            document.body.style.overflow = "hidden";
        }
    }, []);

    const handleComplete = () => {
        sessionStorage.setItem("hasVisited", "true");
        setIsVisible(false);
        document.body.style.overflow = "unset";
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="fixed inset-0 z-50 flex"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.5, delay: 1 } }} // Fade out overlay container last
                >
                    {/* Audio effect could go here (but requested "No sound, visual impact only") */}

                    {/* Left Panel */}
                    <motion.div
                        className="w-1/2 h-full bg-black relative border-r border-[#ff2a2a]/20"
                        initial={{ x: 0 }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%", transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] } }}
                    >
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[2px] h-32 bg-gradient-to-b from-transparent via-[#ff2a2a] to-transparent opacity-80" />

                        {/* Decorative Tech Elements */}
                        <div className="absolute bottom-10 left-10 font-mono text-xs text-[#ff2a2a]/50">
                            <p>SYS.01</p>
                            <p>INIT_SEQ</p>
                        </div>
                    </motion.div>

                    {/* Right Panel */}
                    <motion.div
                        className="w-1/2 h-full bg-black relative border-l border-[#ff2a2a]/20"
                        initial={{ x: 0 }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%", transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] } }}
                    >
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-32 bg-gradient-to-b from-transparent via-[#ff2a2a] to-transparent opacity-80" />

                        {/* Skip Option */}
                        <button
                            onClick={handleComplete}
                            className="absolute bottom-10 right-10 text-xs font-mono text-[#555] hover:text-white transition-colors z-50 uppercase tracking-widest"
                        >
                            Skip Intro
                        </button>
                    </motion.div>

                    {/* Central Loader / Text */}
                    <motion.div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4 z-10"
                        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.5 } }}
                        onAnimationComplete={() => {
                            // Trigger exit after this sequence
                            setTimeout(handleComplete, 2500);
                        }}
                    >
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: 200 }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            className="h-[1px] bg-[#ff2a2a]"
                        />
                        <motion.h1
                            className="text-[#ff2a2a] font-mono tracking-[0.5em] text-sm uppercase cursor-pointer hover:text-[#ff0000] hover:scale-105 transition-all duration-300"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            onClick={handleComplete}
                        >
                            System Access
                        </motion.h1>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: 200 }}
                            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                            className="h-[1px] bg-[#ff2a2a]"
                        />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
