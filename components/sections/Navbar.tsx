"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Menu, Download } from "lucide-react";
import { resume } from "@/data/resume";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetClose,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

const navItems = [
    { name: "About", link: "#about" },
    { name: "Experience", link: "#experience" },
    { name: "Projects", link: "#projects" },
    { name: "Services", link: "#services" },
    { name: "Contact", link: "#contact" },
];

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const activeSection = useActiveSection([
        "about",
        "experience",
        "projects",
        "services",
        "contact",
    ]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        link: string
    ) => {
        e.preventDefault();
        const targetId = link.replace("#", "");
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className={cn(
                "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b",
                scrolled
                    ? "bg-background/80 backdrop-blur-xl border-border/40 shadow-sm py-3"
                    : "bg-transparent border-transparent py-5"
            )}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <Link
                    href="/"
                    className="flex items-center gap-2 font-heading font-bold text-xl tracking-tight z-50 relative group"
                >
                    <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary/20 to-primary/5 border border-primary/20 group-hover:border-primary/50 transition-all duration-300">
                        <span className="text-primary font-bold group-hover:scale-110 transition-transform">
                            AR
                        </span>
                    </div>
                    <span className="hidden sm:block text-foreground/90 group-hover:text-primary transition-colors">
                        {resume.personalInfo.name.split(" ")[0]}
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-1 bg-secondary/30 p-1.5 rounded-full border border-white/5 backdrop-blur-md">
                    {navItems.map((item) => {
                        const isActive = activeSection === item.link.replace("#", "");
                        return (
                            <Link
                                key={item.name}
                                href={item.link}
                                onClick={(e) => handleNavClick(e, item.link)}
                                className={cn(
                                    "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 relative",
                                    isActive
                                        ? "text-primary-foreground"
                                        : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute inset-0 bg-primary rounded-full shadow-lg shadow-primary/25"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10">{item.name}</span>
                            </Link>
                        );
                    })}
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <Button
                        asChild
                        variant="outline"
                        className="rounded-full border-primary/20 hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-all"
                    >
                        <Link href={resume.personalInfo.resumeLink} target="_blank" rel="noopener noreferrer">
                            <Download className="w-4 h-4 mr-2" />
                            Resume
                        </Link>
                    </Button>
                </div>

                {/* Mobile Menu */}
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="shrink-0">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] sm:w-[400px] border-l border-border/50 bg-background/95 backdrop-blur-xl">
                            <SheetHeader className="text-left border-b border-border/50 pb-6 mb-6">
                                <SheetTitle className="font-heading text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-teal-400">
                                    {resume.personalInfo.name}
                                </SheetTitle>
                                <p className="text-sm text-muted-foreground">
                                    {resume.personalInfo.role}
                                </p>
                            </SheetHeader>
                            <div className="flex flex-col gap-2">
                                {navItems.map((item) => {
                                    const isActive = activeSection === item.link.replace("#", "");
                                    return (
                                        <SheetClose key={item.name} asChild>
                                            <Link
                                                href={item.link}
                                                onClick={(e) => handleNavClick(e, item.link)}
                                                className={cn(
                                                    "flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                                                    isActive
                                                        ? "bg-primary/10 text-primary"
                                                        : "hover:bg-secondary/50 text-muted-foreground hover:text-foreground"
                                                )}
                                            >
                                                {item.name}
                                            </Link>
                                        </SheetClose>
                                    );
                                })}
                            </div>
                            <Separator className="my-6 bg-border/50" />
                            <div className="flex flex-col gap-4">
                                <Button asChild className="w-full rounded-xl shadow-lg shadow-primary/20">
                                    <Link href={resume.personalInfo.resumeLink} target="_blank" rel="noopener noreferrer">
                                        <Download className="w-4 h-4 mr-2" />
                                        Download Resume
                                    </Link>
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </motion.nav>
    );
};
