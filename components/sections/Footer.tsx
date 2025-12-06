import React from "react";
import { resume } from "@/data/resume";
import { Github, Linkedin, Instagram } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="py-12 border-t border-border/40 bg-background relative overflow-hidden">
            <div className="absolute inset-0 bg-secondary/5 pointer-events-none" />
            <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex flex-col items-center md:items-start gap-2">
                    <p className="text-foreground font-semibold text-lg">
                        {resume.personalInfo.name}
                    </p>
                    <p className="text-muted-foreground text-sm">
                        © {new Date().getFullYear()} All rights reserved.
                    </p>
                </div>

                <div className="flex items-center gap-6">
                    <a
                        href={resume.personalInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label="GitHub"
                    >
                        <Github className="w-5 h-5" />
                    </a>
                    <a
                        href={resume.personalInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label="LinkedIn"
                    >
                        <Linkedin className="w-5 h-5" />
                    </a>
                    {resume.personalInfo.instagram && (
                        <a
                            href={resume.personalInfo.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary transition-colors"
                            aria-label="Instagram"
                        >
                            <Instagram className="w-5 h-5" />
                        </a>
                    )}
                </div>

                <p className="text-muted-foreground/60 text-sm text-center md:text-right">
                    Built with Next.js, TailwindCSS & Framer Motion
                </p>
            </div>
        </footer>
    );
};
