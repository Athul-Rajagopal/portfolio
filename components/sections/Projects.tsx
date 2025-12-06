"use client";
import React from "react";
import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import { Github, ExternalLink, Code2 } from "lucide-react";
import { Button } from "../ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const Projects = () => {
    return (
        <section id="projects" className="py-24 relative bg-secondary/5">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 tracking-tight">
                        Featured <span className="text-primary">Projects</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Selected projects focused on scale, reliability and automation.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {resume.projects.map((project, index) => {
                        const hasRepo = Boolean(project.github) && project.github !== "#";
                        const hasDemo = Boolean(project.link) && project.link !== "#";

                        return (
                            <motion.div
                                key={project.title ?? index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ y: -5 }}
                            >
                                <Card className="h-full flex flex-col bg-background/50 backdrop-blur-sm border-border/50 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                                    <CardHeader>
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                                <Code2 className="w-5 h-5" />
                                            </div>
                                            <div className="flex gap-2">
                                                {hasRepo && (
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-muted-foreground hover:text-primary"
                                                        asChild
                                                    >
                                                        <a
                                                            href={project.github}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <Github className="w-4 h-4" />
                                                        </a>
                                                    </Button>
                                                )}
                                                {hasDemo && (
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-muted-foreground hover:text-primary"
                                                        asChild
                                                    >
                                                        <a
                                                            href={project.link}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <ExternalLink className="w-4 h-4" />
                                                        </a>
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                        <CardTitle className="text-xl font-bold">
                                            {project.title}
                                        </CardTitle>
                                        <CardDescription className="line-clamp-2">
                                            {project.description}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex-1">
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {(project.tech ?? []).slice(0, 6).map((t) => (
                                                <Badge
                                                    key={t}
                                                    variant="secondary"
                                                    className="bg-secondary/50 hover:bg-secondary/80"
                                                >
                                                    {t}
                                                </Badge>
                                            ))}
                                        </div>
                                        <ul className="space-y-2">
                                            {(project.highlights ?? []).slice(0, 3).map((h, i) => (
                                                <li
                                                    key={i}
                                                    className="text-sm text-muted-foreground flex items-start gap-2"
                                                >
                                                    <span className="mt-1.5 w-1 h-1 rounded-full bg-primary shrink-0" />
                                                    <span className="leading-tight">{h}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                    <CardFooter className="pt-0">
                                        {hasDemo ? (
                                            <Button
                                                className="w-full group"
                                                variant="outline"
                                                asChild
                                            >
                                                <a
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    View Live Demo
                                                    <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                </a>
                                            </Button>
                                        ) : (
                                            <Button
                                                className="w-full group"
                                                variant="outline"
                                                asChild
                                                disabled={!hasRepo}
                                            >
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    View Source Code
                                                    <Github className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                </a>
                                            </Button>
                                        )}
                                    </CardFooter>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
