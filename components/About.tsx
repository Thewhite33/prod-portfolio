'use client'
import { motion } from "framer-motion";
import { CountUp, FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/Animations";
import Link from "next/link";

const stats = [
    { value: 10, label: "YEARS OF EXPERIENCE" },
    { value: 100, label: "COMPLETED PROJECTS" },
    { value: 100, label: "HAPPY CLIENTS" },
];

const About = () => {
    return (
        <div id='about' className="min-h-screen font-[Poppins] bg-background overflow-hidden">

            {/* Hero */}
            <section className="relative flex flex-col justify-center min-h-screen px-8 pt-24 z-10">
                <div className="max-w-5xl mx-auto w-full">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "80px" }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-[2px] bg-primary mb-8"
                    />
                    <motion.h1
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
                        className="font-display text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] text-foreground mb-8"
                    >
                        Crafting{" "}
                        <motion.span
                            initial={{ opacity: 0, filter: "blur(10px)" }}
                            animate={{ opacity: 1, filter: "blur(0px)" }}
                            transition={{ duration: 1.2, delay: 0.6 }}
                            className="text-primary"
                        >
                            Cinematic
                        </motion.span>
                        <br />
                        Stories
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 leading-relaxed"
                    >
                        I’m 
a Cinematographer based in Mumbai, working primarily in Hindi, 
Marathi, and Malayalam cinema as well as Commercials.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.8, type: "spring", stiffness: 200 }}
                    >
                        <Link
                            href="/about"
                            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-secondary text-secondary-foreground text-sm font-medium border border-border hover:border-primary/50 hover:bg-muted transition-all duration-300"
                        >
                            See More
                            <motion.span
                                className="inline-block"
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            >
                                →
                            </motion.span>
                        </Link>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                >
                    <span className="text-xs text-muted-foreground tracking-widest uppercase">Scroll</span>
                    <motion.div
                        className="w-px h-8 bg-muted-foreground/50"
                        animate={{ scaleY: [1, 0.5, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        style={{ transformOrigin: "top" }}
                    />
                </motion.div>
            </section>

            {/* About preview */}
            {/* <section className="px-8 py-24 border-t border-border relative z-10">
                <div className="max-w-5xl mx-auto grid md:grid-cols-[200px_1fr] gap-12">
                    <FadeIn direction="left">
                        <h2 className="font-display text-2xl font-bold text-foreground">About me</h2>
                    </FadeIn>
                    <div>
                        <FadeIn delay={0.1}>
                            <p className="text-lg md:text-2xl text-muted-foreground leading-relaxed mb-4">
                                I'm a Cinematographer based in Mumbai. I've worked primarily in Hindi, Marathi, and Malayalam cinema as well as Commercials.
                            </p>
                        </FadeIn>
                        <FadeIn delay={0.2}>
                            <p className="text-muted-foreground mb-10">(More details here if necessary)</p>
                        </FadeIn>
                        <FadeIn delay={0.3}>
                            <Link
                                href="/about"
                                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-secondary text-secondary-foreground text-sm font-medium border border-border hover:border-primary/50 hover:bg-muted transition-all duration-300"
                            >
                                See More
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </Link>
                        </FadeIn>
                    </div>
                </div>
            </section> */}

            {/* Stats */}
            <section className="px-8 py-24 border-t border-border relative z-10">
                <div className="max-w-5xl mx-auto">
                    {/* Cross decorations */}
                    <div className="hidden md:flex justify-center gap-32 mb-4">
                        {stats.map((_, i) => (
                            <FadeIn key={i} delay={i * 0.15}>
                                <div className="text-border text-2xl select-none">+</div>
                            </FadeIn>
                        ))}
                    </div>
                    <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        {stats.map((s) => (
                            <StaggerItem key={s.label}>
                                <p className="font-display text-6xl md:text-7xl font-bold text-black mb-2">
                                    <CountUp target={s.value} />
                                </p>
                                <p className="text-sm tracking-[0.2em] font-semibold text-black">{s.label}</p>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>
        </div>
    );
};

export default About;
