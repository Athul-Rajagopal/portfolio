"use client";
import React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { Spotlight } from "../ui/spotlight";
import { resume } from "@/data/resume";
import Link from "next/link";
import { ArrowRight, Terminal } from "lucide-react";

export const Hero = () => {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background/[0.96] antialiased bg-grid-white/[0.02]">
            <Spotlight
                className="-top-40 left-0 md:left-60 md:-top-20"
                fill="white"
            />
            <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-sm font-medium mb-8 backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        Available for New Projects
                    </div>

                    <h1 className="text-5xl md:text-8xl font-bold font-heading tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 bg-opacity-50">
                        Building <span className="text-primary">Digital</span> <br />
                        Experiences
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                        {resume.personalInfo.tagline}. I specialize in building scalable
                        backends, intuitive frontends, and automating complex workflows to
                        deliver exceptional results.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <Button
                            asChild
                            size="lg"
                            className="rounded-full text-base h-12 px-8 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300"
                        >
                            <Link href="#projects">
                                View Projects
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </Link>
                        </Button>

                        <Button
                            asChild
                            variant="outline"
                            size="lg"
                            className="rounded-full text-base h-12 px-8 border-primary/20 hover:bg-primary/10 hover:text-primary transition-all duration-300"
                        >
                            <Link href="#contact">
                                Contact Me
                                <Terminal className="ml-2 w-4 h-4" />
                            </Link>
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
