"use client";
import React from "react";
import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import { Github, ExternalLink, Code2 } from "lucide-react";
import { Button } from "../ui/button";

export const Projects = () => {
    return (
        <section id="projects" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-3">
                        Featured <span className="text-primary">Projects</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Selected projects focused on scale, reliability and automation — click into each card for links and highlights.
                    </p>
                </motion.div>

                {/* Responsive grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {resume.projects.map((project, index) => {
                        const hasRepo = Boolean(project.github) && project.github !== "#";
                        const hasDemo = Boolean(project.link) && project.link !== "#";

                        return (
                            <motion.article
                                key={project.title ?? index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{
                                    delay: index * 0.08,
                                    duration: 0.6,
                                    ease: "easeOut"
                                }}
                                whileHover={{
                                    y: -8,
                                    transition: { duration: 0.3 }
                                }}
                                className="group"
                                aria-labelledby={`project-${index}-title`}
                            >
                                <div
                                    className="relative rounded-2xl overflow-hidden glass-card border border-transparent hover:border-primary/30 transition-all duration-300 flex flex-col hover:shadow-xl"
                                    tabIndex={0}
                                >


                                    {/* Card body */}
                                    <div className="p-5 flex flex-col min-h-[280px]">
                                        <div>
                                            <h3
                                                id={`project-${index}-title`}
                                                className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors"
                                            >
                                                {project.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
                                                {project.description}
                                            </p>
                                        </div>

                                        {/* tech chips */}
                                        <div className="flex flex-wrap gap-6 mb-4">
                                            {(project.tech ?? []).slice(0, 8).map((t) => (
                                                <span
                                                    key={t}
                                                    className="text-xs px-2 py-1 rounded-md bg-background/40 border border-white/6 text-muted-foreground"
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>

                                        {/* highlights */}
                                        <ul className="text-xs text-muted-foreground space-y-2 mb-4">
                                            {(project.highlights ?? []).slice(0, 3).map((h, i) => (
                                                <li key={i} className="flex items-start gap-2">
                                                    <span className="mt-1 w-1 h-1 rounded-full bg-primary/60 shrink-0" />
                                                    <span className="leading-tight">{h}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        {/* Actions: show only if links exist */}
                                        {(hasRepo || hasDemo) && (
                                            <div className="mt-auto flex items-center gap-3">
                                                {hasRepo ? (
                                                    <a
                                                        href={project.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md border border-white/6 hover:bg-primary/8 transition"
                                                        aria-label={`Open ${project.title} repository`}
                                                    >
                                                        <Github className="w-4 h-4" />
                                                        Repo
                                                    </a>
                                                ) : (
                                                    // If repo not present but demo exists, optionally keep a placeholder or nothing.
                                                    null
                                                )}

                                                {hasDemo ? (
                                                    <a
                                                        href={project.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className={`${hasRepo ? "ml-auto" : "ml-auto"} inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-md bg-primary text-black hover:opacity-95 transition`}
                                                        aria-label={`Open ${project.title} demo`}
                                                    >
                                                        <ExternalLink className="w-4 h-4" />
                                                        Live
                                                    </a>
                                                ) : null}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
