"use client";
import React from "react";
import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import { CheckCircle2 } from "lucide-react";

export const About = () => {
    const categories = [
        { title: "Languages", items: resume.skills.languages },
        { title: "Frameworks", items: resume.skills.frameworks },
        { title: "Databases", items: resume.skills.databases },
        { title: "Tools & Infra", items: resume.skills.tools },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" },
        },
    };

    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="grid md:grid-cols-2 gap-16 items-start"
                >
                    {/* Left: Intro + Concepts */}
                    <motion.div variants={itemVariants}>
                        <motion.h2
                            className="text-3xl md:text-4xl font-bold font-heading mb-6"
                            variants={itemVariants}
                        >
                            About <span className="text-primary">Me</span>
                        </motion.h2>

                        <motion.p
                            className="text-muted-foreground text-lg leading-relaxed mb-4"
                            variants={itemVariants}
                        >
                            {resume.personalInfo.bio}
                        </motion.p>

                        <motion.p
                            className="text-muted-foreground text-lg leading-relaxed mb-6"
                            variants={itemVariants}
                        >
                            With a background in Physics, I approach coding with a scientific mindset—optimizing for efficiency, scalability, and precision. Whether it's automating a tedious 10-hour task into a 2-minute script or architecting a real-time gaming server, I thrive on solving complex problems.
                        </motion.p>

                        <motion.div
                            className="grid grid-cols-2 gap-4"
                            variants={containerVariants}
                        >
                            {resume.skills.concepts.slice(0, 6).map((skill, index) => (
                                <motion.div
                                    key={skill}
                                    className="flex items-center gap-3 text-muted-foreground"
                                    variants={itemVariants}
                                    whileHover={{ x: 5, transition: { duration: 0.2 } }}
                                >
                                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                                    <span className="text-sm">{skill}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right: Tech Stack Card */}
                    <motion.div className="relative" variants={itemVariants}>
                        {/* Soft decorative blob */}
                        <div className="absolute -right-16 -top-8 w-56 h-56 rounded-full bg-primary/8 blur-3xl pointer-events-none" />

                        <div className="relative glass-card p-8 rounded-2xl border border-white/6">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-bold">Tech Stack</h3>
                                <span className="text-sm text-muted-foreground">
                                    {resume.skills.languages.length + resume.skills.frameworks.length + resume.skills.databases.length + resume.skills.tools.length} items
                                </span>
                            </div>

                            {/* Categories stacked vertically with clean one-line tech lists */}
                            <motion.div
                                className="space-y-8"
                                variants={containerVariants}
                            >
                                {categories.map((cat, catIndex) => (
                                    <motion.div
                                        key={cat.title}
                                        variants={itemVariants}
                                    >
                                        <h4 className="text-sm font-semibold mb-4 text-muted-foreground/90">
                                            {cat.title}
                                        </h4>

                                        <div className="flex flex-wrap gap-4">
                                            {cat.items.map((tech, techIndex) => (
                                                <motion.span
                                                    key={tech}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    whileInView={{ opacity: 1, scale: 1 }}
                                                    viewport={{ once: true }}
                                                    transition={{
                                                        delay: catIndex * 0.1 + techIndex * 0.05,
                                                        duration: 0.3,
                                                    }}
                                                    whileHover={{
                                                        scale: 1.05,
                                                        transition: { duration: 0.2 }
                                                    }}
                                                    className="inline-flex gap-2 items-center px-3 py-1.5 text-sm font-medium
                                                text-muted-foreground bg-white/5
                                                before:content-['['] after:content-[']']
                                                hover:text-primary hover:bg-primary/5
                                                transition-all duration-200 cursor-default"
                                                >
                                                    {tech}
                                                </motion.span>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
