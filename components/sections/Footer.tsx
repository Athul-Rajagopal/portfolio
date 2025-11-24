import React from "react";
import { resume } from "@/data/resume";

export const Footer = () => {
    return (
        <footer className="py-8 border-t border-gray-200 bg-white">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-gray-600 text-sm">
                    © {new Date().getFullYear()} {resume.personalInfo.name}. All rights reserved.
                </p>
                <p className="text-gray-500 text-sm">
                    Built with Next.js, TailwindCSS & Framer Motion
                </p>
            </div>
        </footer>
    );
};
