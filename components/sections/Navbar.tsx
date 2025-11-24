"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { resume } from "@/data/resume";
import { useActiveSection } from "@/lib/hooks/useActiveSection";

const navItems = [
    { name: "About", link: "#about" },
    { name: "Experience", link: "#experience" },
    { name: "Projects", link: "#projects" },
    { name: "Services", link: "#services" },
    { name: "Contact", link: "#contact" },
];

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    // Track active section
    const activeSection = useActiveSection(["about", "experience", "projects", "services", "contact"]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when sidebar is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isOpen]);

    const fullName = resume?.personalInfo?.name ?? "Athul Rajagopalan P";

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement> | React.MouseEvent<HTMLButtonElement>, link: string) => {
        e.preventDefault();
        setIsOpen(false);

        // Smooth scroll to section
        const targetId = link.replace("#", "");
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const handleCloseMenu = () => {
        setIsOpen(false);
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className={cn(
                    "fixed top-0 inset-x-0 z-50 transition-all duration-500",
                    scrolled
                        ? "bg-white shadow-lg border-b border-gray-200 py-3"
                        : "bg-white shadow-md border-b border-gray-100 py-4"
                )}
            >
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center gap-2 font-heading font-bold text-xl tracking-wider z-50 relative group no-underline"
                    >
                        <motion.span
                            whileHover={{ scale: 1.08, rotate: 5 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-3 py-1.5 rounded-lg bg-gradient-to-br from-primary to-primary/80 text-white font-heading text-sm shadow-md hover:shadow-lg transition-all"
                        >
                            AR
                        </motion.span>
                    </Link>

                    {/* Desktop Menu: show only on medium screens and up */}
                    <div className="hidden md:flex items-center gap-2">
                        {navItems.map((item) => {
                            const isActive = activeSection === item.link.replace("#", "");
                            return (
                                <motion.button
                                    key={item.name}
                                    onClick={(e: any) => handleNavClick(e, item.link)}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={cn(
                                        "text-sm font-semibold transition-all duration-300 relative px-4 py-2.5 rounded-lg cursor-pointer",
                                        isActive
                                            ? "text-white bg-gradient-to-br from-primary to-primary/90 shadow-md"
                                            : "text-gray-700 hover:text-primary hover:bg-gray-50"
                                    )}
                                >
                                    {item.name}
                                </motion.button>
                            );
                        })}
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="ml-2"
                        >
                            <Link
                                href="/resume.pdf"
                                target="_blank"
                                className="px-5 py-2.5 text-xs font-bold text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-all shadow-md hover:shadow-lg no-underline inline-flex items-center gap-2"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Resume
                            </Link>
                        </motion.div>
                    </div>

                    {/* Mobile / Tablet Toggle: visible below 'md' - hide when sidebar is open */}
                    {!isOpen && (
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="md:hidden text-gray-900 z-50 relative p-2.5 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-colors"
                            onClick={() => setIsOpen(true)}
                            aria-label="Open Menu"
                        >
                            <motion.div
                                initial={{ rotate: 90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Menu size={24} strokeWidth={2.5} />
                            </motion.div>
                        </motion.button>
                    )}
                </div>
            </motion.nav>

            {/* Mobile/Tablet Sidebar Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={handleCloseMenu}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 250 }}
                            className="fixed top-0 right-0 bottom-0 w-[340px] bg-white shadow-2xl z-50 md:hidden flex flex-col"
                        >
                            {/* Close Button */}
                            <div className="flex justify-between items-center p-5 border-b border-gray-200 bg-white">
                                <span className="text-sm font-semibold text-gray-900">Menu</span>
                                <motion.button
                                    onClick={handleCloseMenu}
                                    whileHover={{ scale: 1.1, rotate: 90 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="p-2 rounded-lg text-gray-900 hover:bg-gray-100 hover:shadow-sm transition-all"
                                    aria-label="Close menu"
                                >
                                    <X size={22} strokeWidth={2.5} />
                                </motion.button>
                            </div>

                            <div className="flex-1 overflow-y-auto bg-white">
                                {/* Header Section */}
                                <motion.div
                                    initial={{ opacity: 1, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="px-6 py-6 border-b border-gray-200 bg-red-500"
                                >
                                    <h2 className="text-lg font-bold font-heading text-gray-900">
                                        {fullName}
                                    </h2>
                                    <p className="text-sm text-gray-800 mt-2 leading-relaxed font-medium">
                                        {resume?.personalInfo?.role}
                                    </p>
                                </motion.div>

                                {/* Navigation Links with staggered animation */}
                                <div className="flex flex-col gap-2 p-5">
                                    {navItems.map((item, index) => {
                                        const isActive = activeSection === item.link.replace("#", "");
                                        return (
                                            <motion.div
                                                key={item.name}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.1 + index * 0.05 }}
                                            >
                                                <motion.button
                                                    onClick={(e: any) => handleNavClick(e, item.link)}
                                                    whileHover={{ x: 4 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className={cn(
                                                        "w-full text-left px-4 py-3.5 rounded-xl text-base font-semibold transition-all duration-300 cursor-pointer",
                                                        isActive
                                                            ? "bg-gradient-to-br from-primary to-primary/90 text-white shadow-md shadow-primary/20"
                                                            : "text-gray-700 hover:bg-gray-50 hover:text-primary active:bg-gray-100"
                                                    )}
                                                >
                                                    {item.name}
                                                </motion.button>
                                            </motion.div>
                                        );
                                    })}
                                </div>

                                {/* Resume Button */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="px-5 pb-6 mt-auto"
                                >
                                    <a
                                        href="/resume.pdf"
                                        download
                                        onClick={handleCloseMenu}
                                        className="flex items-center justify-center gap-2 w-full px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl hover:from-gray-800 hover:to-gray-700 transition-all shadow-lg hover:shadow-xl no-underline cursor-pointer"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                        Download Resume
                                    </a>
                                </motion.div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};
