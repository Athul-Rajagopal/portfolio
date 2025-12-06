"use client";
import React from "react";
import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import { Calendar, MapPin, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const Experience = () => {
    return (
        <section id="experience" className="py-24 relative bg-background">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 tracking-tight">
                        Professional <span className="text-primary">Experience</span>
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        My journey in the tech industry
                    </p>
                </motion.div>

                <div className="relative border-l border-border/50 ml-4 md:ml-0 space-y-12">
                    {resume.experience.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-8 md:pl-12"
                        >
                            <div className="absolute -left-[9px] top-6 w-5 h-5 rounded-full bg-background border-4 border-primary shadow-lg shadow-primary/20" />

                            <Card className="bg-secondary/10 border-border/50 hover:border-primary/30 transition-all duration-300">
                                <CardContent className="p-6 sm:p-8">
                                    <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 gap-4">
                                        <div>
                                            <h3 className="text-xl md:text-2xl font-bold text-foreground flex items-center gap-2">
                                                {exp.role}
                                            </h3>
                                            <div className="flex items-center gap-2 text-primary font-medium mt-1">
                                                <Briefcase className="w-4 h-4" />
                                                {exp.company}
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-start md:items-end text-sm text-muted-foreground gap-1.5 bg-secondary/30 px-4 py-2 rounded-lg">
                                            <div className="flex items-center gap-1.5">
                                                <Calendar className="w-3.5 h-3.5" />
                                                <span>{exp.period}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <MapPin className="w-3.5 h-3.5" />
                                                <span>{exp.location}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-foreground/80 mb-6 leading-relaxed">
                                        {exp.description}
                                    </p>

                                    <ul className="space-y-3">
                                        {exp.achievements.map((item, i) => (
                                            <li
                                                key={i}
                                                className="text-sm text-muted-foreground flex items-start gap-3"
                                            >
                                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                                                <span className="leading-relaxed">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
