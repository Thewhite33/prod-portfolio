'use client'
import { ArrowLeft } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState } from "react";
import { CountUp, FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/Animations";
import aboutHero from "@/assets/about-hero.jpg";
import article1 from "@/assets/article-1.jpg";
import article2 from "@/assets/article-2.jpg";
import article3 from "@/assets/article-3.jpg";
import article4 from "@/assets/article-4.jpg";
import article5 from "@/assets/article-5.jpg";
import marqueeHoverImg from "@/assets/marquee-hover.jpg";
import Link from "next/link";
import MarqueeWithHover from "@/components/MarqueeHover";
import Navigation from "@/components/Navigation";

const articles = [
    {
        tag: "NEWS",
        title: "Sreechith Vijayyan: Master Cinematographer of Visual Storytelling",
        date: "May 2024",
        author: "YouxTalks",
        image: "https://youxtalks.com/wp-content/uploads/2024/05/SHREECHIT-1.png",
        link: "https://youxtalks.com/entertainment/sreechith-vijayan-damodar-master-cinematographer-of-visual-storytelling/"
    },
    {
        tag: "NEWS",
        title: "Bollywood films that challenged stereotypes artistically in 2023",
        date: "Dec 8, 2023",
        author: "WION",
        image: "https://cdn.wionews.com/sites/default/files/2023/12/08/398036-untitled-design.jpg",
        link: "https://www.wionews.com/entertainment/bollywood/news-bollywood-films-that-challenged-stereotypes-artistically-in-2023-yearender-667616"
    },
    {
        tag: "REVIEW",
        title: "'Dhak Dhak' movie review: No more pillion riding",
        date: "Oct 14, 2023",
        author: "Mid-Day",
        image: "https://m.media-amazon.com/images/M/MV5BNGRiODk4ZDYtMmFkYy00OWM0LTk0NGQtYzhmZjE5NDVjYTcxXkEyXkFqcGc@._V1_FMjpg_UX819_.jpg",
        link: "https://www.mid-day.com/entertainment/bollywood-news/article/dhak-dhak-movie-review-no-more-pillion-riding-23314273"
    },
    {
        tag: "REVIEW",
        title: "'Dhak Dhak': A biker film with heart, humour",
        date: "Oct 13, 2023",
        author: "OnManorama",
        image: "https://img.onmanorama.com/content/dam/mm/en/entertainment/movie-reviews/images/2023/10/13/dhak-dhak-movie-review.jpg?w=1120&h=583",
        link: "https://www.onmanorama.com/entertainment/movie-reviews/2023/10/13/dhak-dhak-movie-review-bollywood-tarun-dudeja-dia-mirza.html"
    },
    {
        tag: "STORIES",
        title: "Transistor Review: A Poignant Short Film",
        date: "Jul 30, 2021",
        author: "Film Companion",
        image: "https://media.assettype.com/film-companion%2Fimport%2Fwp-content%2Fuploads%2F2021%2F07%2FFC_Ahsaas-Channa-starrer-short-film-Transistor-2.jpg?w=640",
        link: "https://www.filmcompanion.in/amp/story/reviews/transistor-review-a-poignant-short-film-rooted-in-the-urgency-of-history-amazon-minitv"
    },
    {
        tag: "REVIEW",
        title: "Dhak Dhak Movie Review: Sweet Joy Ride",
        date: "Oct 2023",
        author: "LatestLY",
        image: "https://m.media-amazon.com/images/M/MV5BNGRiODk4ZDYtMmFkYy00OWM0LTk0NGQtYzhmZjE5NDVjYTcxXkEyXkFqcGc@._V1_FMjpg_UX819_.jpg",
        link: "https://www.latestly.com/entertainment/bollywood/dhak-dhak-movie-review-dia-mirza-ratna-pathak-shah-fatima-sana-shaikh-and-sanjana-sanghi-are-endearing-in-this-sweet-joy-ride-latestly-exclusive-5482365.html"
    }
];

const brands = ["Sony Pictures", "Dharma", "Yash Raj Films", "Netflix India", "Amazon Prime", "Zee Studios"];

const About = () => {
    return (
        <div className="min-h-screen font-[Poppins] bg-white text-neutral-900 overflow-hidden">
            {/* Nav */}
            <Navigation />

            {/* Hero Image */}
            <section className="relative -mt-15">
                <motion.div
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.4, ease: [0.25, 0.4, 0.25, 1] }}
                    className="relative  overflow-hidden"
                >
                    <img
                        src='/i3.jpg'
                        alt="Cinematic film set"
                        className="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-white/60 to-transparent" />
                    <div className="absolute bottom-12 left-8 md:left-16 z-10">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                        >
                            <Link href="/" className="inline-flex items-center gap-2 text-neutral-600 hover:text-neutral-900 transition-colors mb-4 text-sm group">
                                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back
                            </Link>
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
                            className="font-display text-4xl md:text-6xl italic lg:text-8xl font-bold text-neutral-900"
                        >
                            About
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 1.1 }}
                            className="text-neutral-600 max-w-xl mt-3 text-lg"
                        >
                            A full-fledged movie, featured video, and a glimpse into my world of filmmaking.
                        </motion.p>
                    </div>
                </motion.div>
            </section>

            {/* Bio */}
            <section className="px-8 py-20 relative z-10">
                <div className="max-w-5xl mx-auto grid md:grid-cols-[1fr_1.5fr] gap-16">
                    <FadeIn direction="left">
                        <div>
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                                className="aspect-[3/4] rounded-2xl bg-neutral-100 mb-6 overflow-hidden relative shadow-2xl"
                            >
                                <img
                                    src='/dp.png'
                                    alt="Cinematic film set"
                                    className="w-full h-full object-cover"
                                />
                                {/* <span className="absolute bottom-4 left-4 text-white/70 text-sm">Portrait</span> */}
                            </motion.div>
                            <StaggerContainer className="flex gap-4">
                                {[
                                    { label: "AWARDS", val: 5 },
                                    { label: "FILMS", val: 20 },
                                    { label: "ADS", val: 80 },
                                ].map((item) => (
                                    <StaggerItem key={item.label} className="flex-1">
                                        <motion.div
                                            whileHover={{ y: -4, boxShadow: "0 12px 24px -8px rgba(0,0,0,0.15)" }}
                                            transition={{ duration: 0.2 }}
                                            className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-center"
                                        >
                                            <p className="text-amber-600 text-xs font-semibold mb-1">{item.label}</p>
                                            <p className="text-neutral-900 font-display text-lg font-bold">
                                                <CountUp target={item.val} />
                                            </p>
                                        </motion.div>
                                    </StaggerItem>
                                ))}
                            </StaggerContainer>
                        </div>
                    </FadeIn>
                    <div>
                        <FadeIn delay={0.1}>
                            <p className="text-lg md:text-xl text-neutral-600 leading-relaxed mb-6">
                                Born in Alappuzha, Kerala, and now based in Mumbai, Sreechith Vijayyan Damodar has established himself as a versatile voice in contemporary Indian cinematography.
                            </p>
                        </FadeIn>
                        <FadeIn delay={0.2}>
                            <p className="text-neutral-500 leading-relaxed mb-6">
                                He began his career assisting on films and commercials, honing a deep technical foundation before stepping into impressive projects. His notable works include the Hindi feature <em>Zwigato</em> (2023), and multiple acclaimed short films spanning Marathi and Malayalam cinema.
                            </p>
                        </FadeIn>
                        <FadeIn delay={0.3}>
                            <p className="text-neutral-500 leading-relaxed mb-10">
                                From the captivating frames of feature films to sophisticated digital works such as commercials, Sreechith's craft speaks volumes with visual storytelling that transforms raw emotion into powerful cinematic experiences.
                            </p>
                        </FadeIn>

                        <FadeIn delay={0.4}>
                            <div className="flex gap-16">
                                <div>
                                    <p className="font-display text-5xl font-bold text-black">
                                        <CountUp target={10} />
                                    </p>
                                    <p className="text-xs tracking-[0.2em] font-semibold text-neutral-900 mt-1">YEARS OF EXPERIENCE</p>
                                </div>
                                <div>
                                    <p className="font-display text-5xl font-bold text-black">
                                        <CountUp target={100} />
                                    </p>
                                    <p className="text-xs tracking-[0.2em] font-semibold text-neutral-900 mt-1">COMPLETED PROJECTS</p>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Featured Articles */}
            <section className="px-8 py-24 bg-neutral-900 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <FadeIn>
                        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-12 italic">Featured Articles</h2>
                    </FadeIn>
                    {/* Top row: 3 columns */}
                    <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-6">
                        {articles.slice(0, 3).map((a, i) => (
                            <StaggerItem key={i}>
                                <Link href={a.link} target="_blank">
                                    <motion.div className="group cursor-pointer">
                                        <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4">
                                            <motion.img
                                                src={a.image}
                                                alt={a.title}
                                                className="w-full h-full object-cover"
                                                whileHover={{ scale: 1.05 }}
                                                transition={{ duration: 0.5 }}
                                            />
                                        </div>
                                        <span className="text-amber-500 text-xs font-semibold tracking-wider uppercase">{a.tag}</span>
                                        <h3 className="font-display text-base font-bold text-white mt-2 mb-2 leading-snug group-hover:text-amber-400 transition-colors duration-300">
                                            {a.title}
                                        </h3>
                                        <p className="text-xs text-neutral-500">{a.author}  ·  {a.date}</p>
                                    </motion.div>
                                </Link>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                    {/* Bottom row: 2 columns */}
                    <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {articles.slice(3).map((a, i) => (
                            <StaggerItem key={i}>
                                <Link href={a.link} target="_blank">
                                    <motion.div className="group cursor-pointer">
                                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4">
                                        <motion.img
                                            src={a.image}
                                            alt={a.title}
                                            className="w-full h-full object-cover"
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.5 }}
                                        />
                                    </div>
                                    <span className="text-amber-500 text-xs font-semibold tracking-wider uppercase">{a.tag}</span>
                                    <h3 className="font-display text-base font-bold text-white mt-2 mb-2 leading-snug group-hover:text-amber-400 transition-colors duration-300">
                                        {a.title}
                                    </h3>
                                    <p className="text-xs text-neutral-500">{a.author}  ·  {a.date}</p>
                                </motion.div>
                                </Link>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Quote */}
            <section className="px-8 py-24 border-t border-neutral-200 relative z-10 bg-neutral-50">
                <FadeIn>
                    <div className="max-w-3xl mx-auto text-center">
                        <motion.p
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="font-display text-2xl md:text-4xl text-neutral-800 leading-relaxed italic"
                        >
                            "I'm a creative dreamer who turns your{" "}
                            <span className="text-amber-600">ideas</span> into cinematic adventures. Every project is a chance to make magic happen."
                        </motion.p>
                    </div>
                </FadeIn>
            </section>

            {/* Brands */}
            {/* <section className="px-8 py-24 border-t border-neutral-200 relative z-10">
                <div className="max-w-5xl mx-auto text-center">
                    <FadeIn>
                        <h2 className="font-display text-2xl font-bold text-neutral-900 mb-12">Brands I've worked with</h2>
                    </FadeIn>
                    <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {brands.map((b) => (
                            <StaggerItem key={b}>
                                <motion.div
                                    whileHover={{ scale: 1.05, boxShadow: "0 8px 24px -4px rgba(0,0,0,0.1)" }}
                                    transition={{ duration: 0.2 }}
                                    className="flex items-center justify-center py-6 px-4 rounded-xl bg-neutral-50 border border-neutral-200"
                                >
                                    <span className="text-neutral-600 font-medium">{b}</span>
                                </motion.div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section> */}

            {/* Marquee with hover image */}
            <MarqueeWithHover />
        </div>
    );
};

export default About;
