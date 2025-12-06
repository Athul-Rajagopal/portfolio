"use client";
import React from "react";
import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import { CheckCircle2, Code2, Database, Terminal, Cpu } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export const About = () => {
    const categories = [
        {
            title: "Languages",
            items: resume.skills.languages,
            icon: <Code2 className="w-4 h-4 text-primary" />,
        },
        {
            title: "Frameworks",
            items: resume.skills.frameworks,
            icon: <Cpu className="w-4 h-4 text-primary" />,
        },
        {
            title: "Databases",
            items: resume.skills.databases,
            icon: <Database className="w-4 h-4 text-primary" />,
        },
        {
            title: "Tools & Infra",
            items: resume.skills.tools,
            icon: <Terminal className="w-4 h-4 text-primary" />,
        },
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
        <section id="about" className="py-24 relative overflow-hidden bg-secondary/20">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="grid md:grid-cols-2 gap-16 items-start"
                >
                    {/* Left: Intro + Concepts */}
                    <motion.div variants={itemVariants} className="space-y-8">
                        <div>
                            <motion.h2
                                className="text-3xl md:text-5xl font-bold font-heading mb-6 tracking-tight"
                                variants={itemVariants}
                            >
                                About <span className="text-primary">Me</span>
                            </motion.h2>

                            <motion.p
                                className="text-muted-foreground text-lg leading-relaxed mb-6"
                                variants={itemVariants}
                            >
                                {resume.personalInfo.bio}
                            </motion.p>

                            <motion.p
                                className="text-muted-foreground text-lg leading-relaxed"
                                variants={itemVariants}
                            >
                                With a background in Physics, I approach coding with a scientific
                                mindset—optimizing for efficiency, scalability, and precision.
                                Whether it's automating a tedious 10-hour task into a 2-minute
                                script or architecting a real-time gaming server, I thrive on
                                solving complex problems.
                            </motion.p>
                        </div>

                        <motion.div
                            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                            variants={containerVariants}
                        >
                            {resume.skills.concepts.slice(0, 6).map((skill, index) => (
                                <motion.div
                                    key={skill}
                                    className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50 hover:border-primary/50 transition-colors"
                                    variants={itemVariants}
                                    whileHover={{ x: 5 }}
                                >
                                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                                    <span className="text-sm font-medium">{skill}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right: Tech Stack Card */}
                    <motion.div className="relative" variants={itemVariants}>
                        {/* Soft decorative blob */}
                        <div className="absolute -right-16 -top-8 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

                        <Card className="relative bg-background/60 backdrop-blur-xl border-primary/10 shadow-2xl">
                            <CardHeader>
                                <CardTitle className="text-2xl font-bold flex items-center justify-between">
                                    <span>Tech Stack</span>
                                    <span className="text-sm font-normal text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                                        {resume.skills.languages.length +
                                            resume.skills.frameworks.length +
                                            resume.skills.databases.length +
                                            resume.skills.tools.length}{" "}
                                        Technologies
                                    </span>
                                </CardTitle>
                                <CardDescription>
                                    My preferred tools and technologies for building scalable
                                    applications.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-8">
                                {categories.map((cat, catIndex) => (
                                    <motion.div key={cat.title} variants={itemVariants}>
                                        <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-foreground/80">
                                            {cat.icon}
                                            {cat.title}
                                        </div>

                                        <div className="flex flex-wrap gap-2">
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
                                                        transition: { duration: 0.2 },
                                                    }}
                                                    className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-md bg-secondary/50 text-secondary-foreground border border-transparent hover:border-primary/30 hover:bg-primary/5 transition-all cursor-default"
                                                >
                                                    {tech}
                                                </motion.span>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </CardContent>
                        </Card>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
