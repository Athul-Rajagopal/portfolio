"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import { Mail, Phone, Linkedin, Github, Instagram, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Alert, AlertDescription } from "../ui/alert";

type FormState = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

export const Contact = () => {
    const [form, setForm] = useState<FormState>({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(
        null
    );

    const onChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

    const validate = () => {
        if (!form.name.trim()) return "Please enter your name.";
        if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email))
            return "Please enter a valid email.";
        if (!form.message.trim() || form.message.trim().length < 10)
            return "Message must be at least 10 characters.";
        return null;
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus(null);
        const err = validate();
        if (err) {
            setStatus({ ok: false, message: err });
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data?.message || "Failed to send message");

            setStatus({
                ok: true,
                message: "Message sent — thank you! I'll reply soon.",
            });
            setForm({ name: "", email: "", subject: "", message: "" });
        } catch (err: any) {
            setStatus({ ok: false, message: err.message || "Something went wrong" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden bg-background">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 tracking-tight">
                        Get In <span className="text-primary">Touch</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Interested in working together? Share some details and I’ll get back
                        to you.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left - Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <Card className="bg-secondary/10 border-border/50">
                            <CardHeader>
                                <CardTitle>Contact Information</CardTitle>
                                <CardDescription>
                                    Prefer email? Drop a note — I typically reply within 24–48
                                    hours. For urgent work, mention "urgent" in the subject.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <a
                                    href={`mailto:${resume.personalInfo.email}`}
                                    className="flex items-center gap-4 group"
                                >
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                        <Mail className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Email</p>
                                        <p className="font-medium group-hover:text-primary transition-colors">
                                            {resume.personalInfo.email}
                                        </p>
                                    </div>
                                </a>

                                <a
                                    href={`tel:${resume.personalInfo.phone}`}
                                    className="flex items-center gap-4 group"
                                >
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                        <Phone className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Phone</p>
                                        <p className="font-medium group-hover:text-primary transition-colors">
                                            {resume.personalInfo.phone}
                                        </p>
                                    </div>
                                </a>
                            </CardContent>
                        </Card>

                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Connect on Socials</h3>
                            <div className="flex items-center gap-4">
                                {[
                                    {
                                        icon: Linkedin,
                                        href: resume.personalInfo.linkedin,
                                        label: "LinkedIn",
                                    },
                                    {
                                        icon: Github,
                                        href: resume.personalInfo.github,
                                        label: "GitHub",
                                    },
                                    {
                                        icon: Instagram,
                                        href: resume.personalInfo.instagram,
                                        label: "Instagram",
                                    },
                                ].map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href ?? "#"}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                                        aria-label={social.label}
                                    >
                                        <social.icon className="w-5 h-5" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Card className="border-border/50 shadow-lg">
                            <CardHeader>
                                <CardTitle>Send a Message</CardTitle>
                                <CardDescription>
                                    I'll get back to you as soon as possible.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={submit} className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="contact-name">
                                                Name <span className="text-destructive">*</span>
                                            </Label>
                                            <Input
                                                id="contact-name"
                                                name="name"
                                                value={form.name}
                                                onChange={onChange}
                                                placeholder="Your name"
                                                className="bg-background"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="contact-email">
                                                Email <span className="text-destructive">*</span>
                                            </Label>
                                            <Input
                                                id="contact-email"
                                                name="email"
                                                type="email"
                                                value={form.email}
                                                onChange={onChange}
                                                placeholder="you@company.com"
                                                className="bg-background"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="contact-subject">Subject</Label>
                                        <Input
                                            id="contact-subject"
                                            name="subject"
                                            value={form.subject}
                                            onChange={onChange}
                                            placeholder="Brief subject"
                                            className="bg-background"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="contact-message">
                                            Message <span className="text-destructive">*</span>
                                        </Label>
                                        <Textarea
                                            id="contact-message"
                                            name="message"
                                            rows={5}
                                            value={form.message}
                                            onChange={onChange}
                                            placeholder="Tell me about your project..."
                                            className="bg-background resize-none"
                                        />
                                    </div>

                                    {status && (
                                        <Alert
                                            variant={status.ok ? "default" : "destructive"}
                                            className={status.ok ? "border-primary/50 text-primary" : ""}
                                        >
                                            {status.ok ? (
                                                <CheckCircle2 className="h-4 w-4" />
                                            ) : (
                                                <AlertCircle className="h-4 w-4" />
                                            )}
                                            <AlertDescription>{status.message}</AlertDescription>
                                        </Alert>
                                    )}

                                    <div className="flex items-center justify-between pt-2">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            onClick={() => {
                                                setForm({
                                                    name: "",
                                                    email: "",
                                                    subject: "",
                                                    message: "",
                                                });
                                                setStatus(null);
                                            }}
                                        >
                                            Reset
                                        </Button>
                                        <Button type="submit" disabled={loading} className="min-w-[140px]">
                                            {loading ? (
                                                <>
                                                    <span className="animate-spin mr-2">⏳</span>
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    Send Message
                                                    <Send className="ml-2 w-4 h-4" />
                                                </>
                                            )}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
