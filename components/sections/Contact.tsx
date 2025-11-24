"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import { Mail, Phone, Linkedin, Github, Instagram, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Card, CardContent } from "../ui/card";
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
    const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

    const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

    const validate = () => {
        if (!form.name.trim()) return "Please enter your name.";
        if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) return "Please enter a valid email.";
        if (!form.message.trim() || form.message.trim().length < 10) return "Message must be at least 10 characters.";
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

            setStatus({ ok: true, message: "Message sent — thank you! I'll reply soon." });
            setForm({ name: "", email: "", subject: "", message: "" });
        } catch (err: any) {
            setStatus({ ok: false, message: err.message || "Something went wrong" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-3">
                        Get In <span className="text-primary">Touch</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Interested in working together? Share some details and I’ll get back to you.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-10 items-start">
                    {/* Left - Contact Info */}
                    <motion.div initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                        <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
                        <p className="text-muted-foreground mb-6">
                            Prefer email? Drop a note — I typically reply within 24–48 hours. For urgent work, mention "urgent" in the subject.
                        </p>

                        <div className="space-y-5">
                            <a
                                href={`mailto:${resume.personalInfo.email}`}
                                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors"
                            >
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-background/5 flex items-center justify-center">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground/80">Email</p>
                                    <p className="font-medium">{resume.personalInfo.email}</p>
                                </div>
                            </a>

                            <a
                                href={`tel:${resume.personalInfo.phone}`}
                                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors"
                            >
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-background/5 flex items-center justify-center">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground/80">Phone</p>
                                    <p className="font-medium">{resume.personalInfo.phone}</p>
                                </div>
                            </a>

                            <div>
                                <p className="text-sm text-muted-foreground mb-3">Find me on</p>
                                <div className="flex items-center gap-6">
                                    <a
                                        href={resume.personalInfo.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-full bg-background/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-black transition"
                                        aria-label="LinkedIn"
                                    >
                                        <Linkedin className="w-5 h-5" />
                                    </a>

                                    <a
                                        href={resume.personalInfo.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-full bg-background/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-black transition"
                                        aria-label="GitHub"
                                    >
                                        <Github className="w-5 h-5" />
                                    </a>

                                    <a
                                        href={resume.personalInfo.instagram ?? "#"}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-full bg-background/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-black transition"
                                        aria-label="Instagram"
                                    >
                                        <Instagram className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="w-full h-[10px] bg-white/6 my-12">

                    </div>

                    {/* Right - Form */}
                    <motion.div initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                        <Card className="border-white/10 bg-white/5 backdrop-blur-sm shadow-xl">
                            <CardContent className="p-6 sm:p-8">
                                <form onSubmit={submit} className="space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div className="space-y-2">
                                            <Label htmlFor="contact-name" className="text-muted-foreground">
                                                Name <span className="text-red-400">*</span>
                                            </Label>
                                            <Input
                                                id="contact-name"
                                                name="name"
                                                type="text"
                                                value={form.name}
                                                onChange={onChange}
                                                placeholder="Your name"
                                                className="bg-white/5 border-white/10 focus:border-primary/50"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="contact-email" className="text-muted-foreground">
                                                Email <span className="text-red-400">*</span>
                                            </Label>
                                            <Input
                                                id="contact-email"
                                                name="email"
                                                type="email"
                                                value={form.email}
                                                onChange={onChange}
                                                placeholder="you@company.com"
                                                className="bg-white/5 border-white/10 focus:border-primary/50"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="contact-subject" className="text-muted-foreground">
                                            Subject
                                        </Label>
                                        <Input
                                            id="contact-subject"
                                            name="subject"
                                            type="text"
                                            value={form.subject}
                                            onChange={onChange}
                                            placeholder="Brief subject"
                                            className="bg-white/5 border-white/10 focus:border-primary/50"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="contact-message" className="text-muted-foreground">
                                            Message <span className="text-red-400">*</span>
                                        </Label>
                                        <Textarea
                                            id="contact-message"
                                            name="message"
                                            rows={6}
                                            value={form.message}
                                            onChange={onChange}
                                            placeholder="Tell me about your project..."
                                            className="bg-white/5 border-white/10 focus:border-primary/50 resize-none"
                                        />
                                    </div>

                                    {/* status */}
                                    {status && (
                                        <Alert variant={status.ok ? "success" : "destructive"} className="animate-in fade-in slide-in-from-top-2 duration-300">
                                            {status.ok ? (
                                                <CheckCircle2 className="h-4 w-4" />
                                            ) : (
                                                <AlertCircle className="h-4 w-4" />
                                            )}
                                            <AlertDescription>
                                                {status.message}
                                            </AlertDescription>
                                        </Alert>
                                    )}

                                    <div className="flex items-center gap-4 pt-2">
                                        <Button
                                            type="submit"
                                            className="inline-flex items-center justify-center min-w-[140px]"
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <>
                                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Sending...
                                                </>
                                            ) : (
                                                "Send Message"
                                            )}
                                        </Button>

                                        <button
                                            type="button"
                                            className="text-sm text-muted-foreground hover:text-primary transition"
                                            onClick={() => {
                                                setForm({ name: "", email: "", subject: "", message: "" });
                                                setStatus(null);
                                            }}
                                        >
                                            Reset
                                        </button>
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
