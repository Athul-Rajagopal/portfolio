"use client";
import { useState, useEffect } from "react";

/**
 * Custom hook to track the currently active section in the viewport
 * Uses Intersection Observer API for efficient scroll tracking
 */
export function useActiveSection(sectionIds: string[]) {
    const [activeSection, setActiveSection] = useState<string>("");

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: "-20% 0px -70% 0px", // Trigger when section is ~30% visible
            threshold: 0,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    // Extract the section id from the element's id attribute
                    const sectionId = entry.target.id;
                    setActiveSection(sectionId);
                }
            });
        }, observerOptions);

        // Observe all sections
        sectionIds.forEach((id) => {
            const element = document.getElementById(id);
            if (element) {
                observer.observe(element);
            }
        });

        return () => {
            observer.disconnect();
        };
    }, [sectionIds]);

    return activeSection;
}
