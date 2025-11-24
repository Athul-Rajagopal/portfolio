"use client";
import React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { Meteors } from "../ui/meteors";
import { resume } from "@/data/resume";
import Link from "next/link";

export const Hero = () => {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-background">
            <div className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-100/40 via-background to-background" />

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-teal-50 border border-teal-200 text-sm text-primary font-medium mb-6">
                        Available for Freelance & Full-time
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold font-heading tracking-tight mb-6">
                        Architecting <span className="text-gradient-teal">Scalable</span> <br />
                        Real-Time Systems
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                        {resume.personalInfo.tagline}. I build high-performance backends and automate complex workflows.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <Link href="#projects">
                            <Button
                                className="h-12 px-8 text-base rounded-full 
                       bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
                       text-white shadow-xl hover:shadow-2xl
                       hover:scale-105 transition-all duration-300"
                            >
                                View My Work
                            </Button>
                        </Link>

                        <Link href="#contact">
                            <Button
                                className="h-12 px-8 text-base rounded-full 
                       bg-gray-900 text-white 
                       border border-gray-700
                       hover:bg-gray-800 hover:scale-105 
                       transition-all duration-300"
                            >
                                Contact Me
                            </Button>
                        </Link>
                    </div>

                </motion.div>
            </div>

            <Meteors number={20} />
        </section>
    );
};
