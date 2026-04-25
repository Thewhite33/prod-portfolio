'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setStatus('idle'), 3000);
            } else {
                setStatus('error');
                setTimeout(() => setStatus('idle'), 3000);
            }
        } catch (error) {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <section id="contact" className="min-h-[80vh] font-[Poppins] flex flex-col items-center justify-center px-4 md:px-12 py-24 bg-background border-t border-border">
            <div className="w-full max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 md:mb-24 text-center md:text-left"
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight mb-4">
                        Let's Work Together
                    </h2>
                    <p className="text-muted-foreground text-lg md:text-xl max-w-2xl">
                        Have a project in mind? Let's discuss how we can bring your vision to life with cinematic excellence.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Contact Info (Left) */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col gap-10"
                    >
                        <div className="flex flex-col gap-6">
                            <div className="flex items-center gap-4 text-foreground hover:text-primary transition-colors">
                                <span className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary border border-border">
                                    <Mail size={20} />
                                </span>
                                <div>
                                    <h4 className="text-xs md:text-sm text-muted-foreground tracking-widest mb-1">Email</h4>
                                    <a href="mailto:sreechithvijayandop@gmail.com" className="text-xs md:text-xl font-medium">sreechithvijayandop@gmail.com</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-foreground hover:text-primary transition-colors">
                                <span className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary border border-border">
                                    <Phone size={20} />
                                </span>
                                <div>
                                    <h4 className="text-xs md:text-sm text-muted-foreground tracking-widest mb-1">Phone</h4>
                                    <a href="tel: +9196991396720" className="text-xs md:text-xl font-medium"> +91 96991 39672</a>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm text-muted-foreground uppercase tracking-widest mb-6">Socials</h4>
                            <div className="flex gap-4">
                                {[
                                    { icon: Instagram, href: "https://www.instagram.com/sreechith_vijayyan/" },
                                    { icon: Twitter, href: "https://twitter.com" },
                                    { icon: Linkedin, href: "https://linkedin.com" },
                                    { icon: Facebook, href: "https://facebook.com" },
                                ].map((social, i) => (
                                    <a
                                        key={i}
                                        href={social.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-foreground hover:text-primary hover:-translate-y-1 hover:border-primary border border-border transition-all duration-300"
                                    >
                                        <social.icon size={20} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form (Right) */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="name" className="text-sm font-medium text-muted-foreground tracking-wide ">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="px-0 py-4 normal-case bg-transparent border-b border-border focus:border-primary outline-none text-foreground text-lg transition-colors placeholder:text-muted-foreground/30"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div className="flex flex-col gap-2 mt-2">
                                <label htmlFor="email" className="text-sm font-medium text-muted-foreground tracking-wide">Your Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="px-0 py-4 bg-transparent border-b border-border focus:border-primary outline-none text-foreground text-lg transition-colors placeholder:text-muted-foreground/30"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div className="flex flex-col gap-2 mt-2">
                                <label htmlFor="message" className="text-sm font-medium text-muted-foreground tracking-wide uppercase">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="px-0 py-4 bg-transparent border-b border-border focus:border-primary outline-none text-foreground text-lg transition-colors resize-none placeholder:text-muted-foreground/30"
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'loading'}
                                className={`
                                    mt-8 px-8 py-4 rounded-full text-sm font-medium uppercase tracking-widest transition-all duration-300
                                    ${status === 'loading' ? 'bg-muted text-muted-foreground cursor-not-allowed' :
                                        status === 'success' ? 'bg-[#ff6b35] text-white' :
                                            status === 'error' ? 'bg-destructive text-white' :
                                                'bg-foreground text-background hover:opacity-90'}
                                `}
                            >
                                {status === 'idle' && 'Send Message'}
                                {status === 'loading' && 'Sending...'}
                                {status === 'success' && 'Message Sent!'}
                                {status === 'error' && 'Error. Try Again'}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;