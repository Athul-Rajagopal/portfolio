"use client";
import React from "react";
import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import { Server, Zap, Bot, Code, Layout } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

const iconMap: Record<string, React.ElementType> = {
    Server: Server,
    Zap: Zap,
    Bot: Bot,
    Code: Code,
    Layout: Layout,
};

export const Services = () => {
    return (
        <section id="services" className="py-24 relative bg-background">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 tracking-tight">
                        My <span className="text-primary">Services</span>
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Specialized solutions for your business needs
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {resume.services.map((service, index) => {
                        const Icon = iconMap[service.icon] || Code;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{
                                    delay: index * 0.1,
                                    duration: 0.5,
                                    ease: "easeOut",
                                }}
                                whileHover={{
                                    y: -8,
                                    transition: { duration: 0.3 },
                                }}
                            >
                                <Card className="h-full bg-secondary/10 border-border/50 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                                    <CardHeader>
                                        <motion.div
                                            className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
                                            whileHover={{
                                                rotate: [0, -10, 10, -10, 0],
                                                transition: { duration: 0.5 },
                                            }}
                                        >
                                            <Icon className="w-6 h-6 text-primary" />
                                        </motion.div>
                                        <CardTitle className="text-xl font-bold">
                                            {service.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-base leading-relaxed">
                                            {service.description}
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
