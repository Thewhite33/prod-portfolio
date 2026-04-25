'use client'
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import Navigation from "@/components/Navigation";

const categories = [
    "All",
    "Film",
    "Web Series",
    "Short Film",
    "Commercials",
    "Digital Film",
    "Documentary",
    "Corporate",
    "Music Film",
    "Film Promo",
];

interface Project {
    title: string;
    image: string;
    category: string;
    company: string;
    video?: string;
    videoType?: string;
    link?: string;
}

const projects: Project[] = [
    // FEATURE FILM
    {
        title: "Dhak Dhak",
        image: "https://m.media-amazon.com/images/M/MV5BNGRiODk4ZDYtMmFkYy00OWM0LTk0NGQtYzhmZjE5NDVjYTcxXkEyXkFqcGc@._V1_FMjpg_UX819_.jpg",
        category: "Film",
        company: "NETFLIX",
        video: "https://www.youtube.com/watch?v=A33H3ddSOcM",
        videoType: "youtube",
    },
    // WEB SERIES
    {
        title: "TVF Sandeep Bhaiya",
        image: "https://img.youtube.com/vi/gYu2dEju6bI/maxresdefault.jpg",
        category: "Web Series",
        company: "TVF",
        video: "https://www.youtube.com/watch?v=gYu2dEju6bI",
        videoType: "youtube",
    },
    {
        title: "Medical Dreams by Girliyapa",
        image: "https://img.youtube.com/vi/9KCi1vaXs4E/maxresdefault.jpg",
        category: "Web Series",
        company: "GIRLIYAPA",
        video: "https://www.youtube.com/watch?v=9KCi1vaXs4E",
        videoType: "youtube",
    },
    // SHORT FILMS
    {
        title: "Transistor",
        image: "https://m.media-amazon.com/images/S/pv-target-images/909ed98fec14b3617d9b699b39798d8cbeedce1c6ca5631e2a5589ae0385a558.__SX990__SY558__QL60__._TTW_.jpg",
        category: "Short Film",
        company: "AMAZON MINITV",
        link: "https://www.amazon.in/minitv/tp/934c89d0-8820-4a21-b8be-2accfad8e69d",
    },
    {
        title: "Dhavak",
        image: "https://m.media-amazon.com/images/S/pv-target-images/c0cfcc3287b568c3e1c6ab081c28c9907904862b5b91d2899a1c05567d8248e7.__SX990__SY558__QL60__._TTW_.jpg",
        category: "Short Film",
        company: "AMAZON MINITV",
        link: "https://www.amazon.in/minitv/tp/b8235130-a88c-4fd6-a190-d5227a19d33c",
    },
    {
        title: "Runner Up",
        image: "https://img.youtube.com/vi/q-F3iITwNDw/maxresdefault.jpg",
        category: "Short Film",
        company: "INDEPENDENT",
        video: "https://www.youtube.com/watch?v=q-F3iITwNDw",
        videoType: "youtube",
    },
    {
        title: "Tasalli Se",
        image: "https://m.media-amazon.com/images/S/pv-target-images/391024617a183a52cac1cae77b7e7cf7ba1a321e7e6ed80372acfe97a634ad18.__SX990__SY558__QL60__._TTW_.jpg",
        category: "Short Film",
        company: "AMAZON MINITV",
        link: "https://www.amazon.in/minitv/tp/1ba0c1eb-1a48-4f11-b9c5-df87bf132a6e",
    },
    {
        title: "Chubhan",
        image: "https://img.youtube.com/vi/9p8eAA8W0w4/maxresdefault.jpg",
        category: "Short Film",
        company: "AMAZON MINITV",
        video: "https://www.youtube.com/watch?v=9p8eAA8W0w4",
        videoType: "youtube",
    },
    {
        title: "Samakalikam",
        image: "https://img.youtube.com/vi/T5c4L8N6UfI/maxresdefault.jpg",
        category: "Short Film",
        company: "INDEPENDENT",
        video: "https://www.youtube.com/watch?v=T5c4L8N6UfI",
        videoType: "youtube",
    },
    // DIGITAL COMMERCIALS
    {
        title: "NUSH Athleisure Collection 2019",
        image: "https://img.youtube.com/vi/4F0yeejIJyU/maxresdefault.jpg",
        category: "Commercials",
        company: "NUSH",
        video: "https://www.youtube.com/watch?v=4F0yeejIJyU",
        videoType: "youtube",
    },
    {
        title: "Sangeetha Mobiles Retro TVC",
        image: "https://img.youtube.com/vi/fGemNeuuK1g/maxresdefault.jpg",
        category: "Commercials",
        company: "SANGEETHA MOBILES",
        video: "https://www.youtube.com/watch?v=fGemNeuuK1g",
        videoType: "youtube",
    },
    {
        title: "Melorra Jewellery Valentine Special",
        image: "https://img.youtube.com/vi/mAWqHr8gRdQ/maxresdefault.jpg",
        category: "Commercials",
        company: "MELORRA",
        video: "https://www.youtube.com/watch?v=mAWqHr8gRdQ",
        videoType: "youtube",
    },
    {
        title: "Acnes Women's Face Pack TVC",
        image: "https://i3.ytimg.com/vi/VtDGTdNLnrM/hqdefault.jpg",
        category: "Commercials",
        company: "ACNES",
        video: "https://www.youtube.com/watch?v=VtDGTdNLnrM",
        videoType: "youtube",
    },
    {
        title: "Star Union Dai-ichi – Bima Hai Zaroori",
        image: "https://img.youtube.com/vi/X5tRs5FdJyQ/maxresdefault.jpg",
        category: "Commercials",
        company: "STAR UNION DAI-ICHI",
        video: "https://www.youtube.com/watch?v=X5tRs5FdJyQ",
        videoType: "youtube",
    },
    {
        title: "Mathrubhumi Football Katta Fan",
        image: "https://img.youtube.com/vi/pnDCG4w-vzQ/maxresdefault.jpg",
        category: "Commercials",
        company: "MATHRUBHUMI",
        video: "https://www.youtube.com/watch?v=pnDCG4w-vzQ",
        videoType: "youtube",
    },
    {
        title: "Lavie Love List",
        image: "https://img.youtube.com/vi/TyfJGIIMGXE/maxresdefault.jpg",
        category: "Commercials",
        company: "LAVIE",
        video: "https://www.youtube.com/watch?v=TyfJGIIMGXE",
        videoType: "youtube",
    },
    {
        title: "Mathrubhumi Sammana Varsham",
        image: "https://img.youtube.com/vi/llON3tRvT34/maxresdefault.jpg",
        category: "Commercials",
        company: "MATHRUBHUMI",
        video: "https://www.youtube.com/watch?v=llON3tRvT34",
        videoType: "youtube",
    },
    {
        title: "Melorra Jewellery",
        image: "https://img.youtube.com/vi/agPgBodppuI/maxresdefault.jpg",
        category: "Commercials",
        company: "MELORRA",
        video: "https://www.youtube.com/watch?v=agPgBodppuI",
        videoType: "youtube",
    },
    {
        title: "OXY Men Face Wash TVC",
        image: "https://img.youtube.com/vi/g24ov26t26o/maxresdefault.jpg",
        category: "Commercials",
        company: "OXY",
        video: "https://www.youtube.com/watch?v=g24ov26t26o",
        videoType: "youtube",
    },
    {
        title: "#Takebacksleep – Insecurity",
        image: "https://img.youtube.com/vi/hR0DuVDTC14/maxresdefault.jpg",
        category: "Commercials",
        company: "BOMBAY DYEING",
        video: "https://www.youtube.com/watch?v=hR0DuVDTC14",
        videoType: "youtube",
    },
    {
        title: "Green Valley Commercial",
        image: "https://img.youtube.com/vi/10GWYCt8DDM/maxresdefault.jpg",
        category: "Commercials",
        company: "GREEN VALLEY",
        video: "https://www.youtube.com/watch?v=10GWYCt8DDM",
        videoType: "youtube",
    },
    {
        title: "#Takebacksleep – Technology Intrusion",
        image: "https://img.youtube.com/vi/vWJ9HJcuLmg/maxresdefault.jpg",
        category: "Commercials",
        company: "BOMBAY DYEING",
        video: "https://www.youtube.com/watch?v=vWJ9HJcuLmg",
        videoType: "youtube",
    },
    // DIGITAL FILMS
    {
        title: "Gentleman kise kehte hai? – The Man Company",
        image: "https://img.youtube.com/vi/cpA0J62LMB0/maxresdefault.jpg",
        category: "Digital Film",
        company: "THE MAN COMPANY",
        video: "https://www.youtube.com/watch?v=cpA0J62LMB0",
        videoType: "youtube",
    },
    {
        title: "Brahmastra Logo Launch",
        image: "https://img.youtube.com/vi/oksurjCOQ5U/maxresdefault.jpg",
        category: "Digital Film",
        company: "DHARMA PRODUCTIONS",
        video: "https://www.youtube.com/watch?v=oksurjCOQ5U",
        videoType: "youtube",
    },
    {
        title: "Godrej – The Collected Home",
        image: "https://img.youtube.com/vi/1iAhgQFqB_E/maxresdefault.jpg",
        category: "Digital Film",
        company: "GODREJ",
        video: "https://www.youtube.com/watch?v=1iAhgQFqB_E",
        videoType: "youtube",
    },
    // DOCUMENTARY FILMS
    {
        title: "Reach For Better: Ep 5 – Seek Guidance",
        image: "https://img.youtube.com/vi/LaXUi_0_AUM/maxresdefault.jpg",
        category: "Documentary",
        company: "REACH FOR BETTER",
        video: "https://www.youtube.com/watch?v=LaXUi_0_AUM",
        videoType: "youtube",
    },
    {
        title: "UBI Documentary Film",
        image: "https://img.youtube.com/vi/zXxub8dg070/maxresdefault.jpg",
        category: "Documentary",
        company: "UBI",
        video: "https://www.youtube.com/watch?v=zXxub8dg070",
        videoType: "youtube",
    },
    {
        title: "Reach For Better: Ep 3 – Start Early",
        image: "https://img.youtube.com/vi/MysyAMtlk4s/maxresdefault.jpg",
        category: "Documentary",
        company: "REACH FOR BETTER",
        video: "https://www.youtube.com/watch?v=MysyAMtlk4s",
        videoType: "youtube",
    },
    {
        title: "Reach For Better: Ep 1 – Stay Resilient",
        image: "https://img.youtube.com/vi/TSEUVPc77lM/sddefault.jpg",
        category: "Documentary",
        company: "REACH FOR BETTER",
        video: "https://www.youtube.com/watch?v=TSEUVPc77lM",
        videoType: "youtube",
    },
    // CORPORATE FILMS
    {
        title: "UST Global Corporate Film",
        image: "https://img.youtube.com/vi/PVWWUbaIVek/maxresdefault.jpg",
        category: "Corporate",
        company: "UST GLOBAL",
        video: "https://www.youtube.com/watch?v=PVWWUbaIVek",
        videoType: "youtube",
    },
    {
        title: "It All Comes Back To Design – Godrej",
        image: "https://img.youtube.com/vi/BHeeNNf84IE/maxresdefault.jpg",
        category: "Corporate",
        company: "GODREJ",
        video: "https://www.youtube.com/watch?v=BHeeNNf84IE",
        videoType: "youtube",
    },
    {
        title: "Oushadhi Corporate",
        image: "https://img.youtube.com/vi/kJwo0SSTBDQ/maxresdefault.jpg",
        category: "Corporate",
        company: "OUSHADHI",
        video: "https://www.youtube.com/watch?v=kJwo0SSTBDQ",
        videoType: "youtube",
    },
    {
        title: "Godrej Ascend Luxurious 3 BHK",
        image: "https://img.youtube.com/vi/pkn5Bj4aUC8/maxresdefault.jpg",
        category: "Corporate",
        company: "GODREJ",
        video: "https://www.youtube.com/watch?v=pkn5Bj4aUC8",
        videoType: "youtube",
    },
    // MUSIC FILMS
    {
        title: "Kangal Oya Music Video",
        image: "https://img.youtube.com/vi/XuPpmCqGg5U/maxresdefault.jpg",
        category: "Music Film",
        company: "INDEPENDENT",
        video: "https://www.youtube.com/watch?v=XuPpmCqGg5U",
        videoType: "youtube",
    },
    {
        title: "Roll Rida – Chinna feat. Vikas Badisa",
        image: "https://img.youtube.com/vi/v1WVwMfd6E4/maxresdefault.jpg",
        category: "Music Film",
        company: "ROLL RIDA",
        video: "https://www.youtube.com/watch?v=v1WVwMfd6E4",
        videoType: "youtube",
    },
    {
        title: "Tere Labh Pe – Official Music Video",
        image: "https://img.youtube.com/vi/neFSdEeukrs/maxresdefault.jpg",
        category: "Music Film",
        company: "INDEPENDENT",
        video: "https://www.youtube.com/watch?v=neFSdEeukrs",
        videoType: "youtube",
    },
    {
        title: "Meri Akhiyaan – Official Music Video",
        image: "https://img.youtube.com/vi/CAJa4QtfFVY/maxresdefault.jpg",
        category: "Music Film",
        company: "INDEPENDENT",
        video: "https://www.youtube.com/watch?v=CAJa4QtfFVY",
        videoType: "youtube",
    },
    {
        title: "Roz Roz Tumko – Official Music Video",
        image: "https://img.youtube.com/vi/nm1KotYdngc/maxresdefault.jpg",
        category: "Music Film",
        company: "INDEPENDENT",
        video: "https://www.youtube.com/watch?v=nm1KotYdngc",
        videoType: "youtube",
    },
    {
        title: "Aararo I A Thousand Years – ZIA",
        image: "https://img.youtube.com/vi/-IUV0pOZrpc/maxresdefault.jpg",
        category: "Music Film",
        company: "ZIA",
        video: "https://www.youtube.com/watch?v=-IUV0pOZrpc",
        videoType: "youtube",
    },
    // FILM PROMOS
    {
        title: "Shershaah",
        image: "https://img.youtube.com/vi/vM-kKNZrqhE/maxresdefault.jpg",
        category: "Film Promo",
        company: "DHARMA PRODUCTIONS",
        video: "https://www.youtube.com/watch?v=vM-kKNZrqhE",
        videoType: "youtube",
    },
    {
        title: "Sardar Udham Singh",
        image: "https://img.youtube.com/vi/0PvWBTxgVTU/maxresdefault.jpg",
        category: "Film Promo",
        company: "RISING SUN FILMS",
        video: "https://www.youtube.com/watch?v=0PvWBTxgVTU",
        videoType: "youtube",
    },
    {
        title: "Toofaan",
        image: "https://img.youtube.com/vi/1_qbPBepII8/maxresdefault.jpg",
        category: "Film Promo",
        company: "EXCEL ENTERTAINMENT",
        video: "https://www.youtube.com/watch?v=1_qbPBepII8",
        videoType: "youtube",
    },
];

// Helpers
const getYouTubeEmbedUrl = (url: string) => {
    let id: string | undefined;
    if (url.includes("youtu.be/")) {
        id = url.split("youtu.be/")[1]?.split("?")[0];
    } else if (url.includes("watch?v=")) {
        id = new URLSearchParams(url.split("?")[1]).get("v") ?? undefined;
    }
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=0&controls=1&rel=0`;
};

const Projects = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [playingIndex, setPlayingIndex] = useState<number | null>(null);
    const navigate = useRouter();

    const filtered =
        activeCategory === "All"
            ? projects
            : projects.filter((p) => p.category === activeCategory);

    const handlePlayClick = (e: React.MouseEvent, globalIndex: number) => {
        e.stopPropagation();
        if (playingIndex === globalIndex) {
            setPlayingIndex(null);
            return;
        }
        setPlayingIndex(globalIndex);
    };

    const handleClose = (e: React.MouseEvent) => {
        e.stopPropagation();
        setPlayingIndex(null);
    };

    // Map filtered item back to a stable key for playingIndex tracking
    const getGlobalIndex = (project: Project) =>
        projects.findIndex((p) => p.title === project.title && p.category === project.category);

    return (
        <div className="min-h-screen font-[Poppins] bg-foreground text-primary-foreground">
            {/* Hero */}
            <Navigation />
            <section className="relative h-[340px] md:h-[420px] overflow-hidden flex items-end">
                <img
                    src='https://img.youtube.com/vi/gYu2dEju6bI/maxresdefault.jpg'
                    alt="Hero background"
                    className="absolute inset-0 w-full h-full opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/60 to-transparent" />
                <div className="relative z-10 px-6 md:px-16 pb-12 w-full">
                    <button
                        onClick={() => navigate.push("/")}
                        className="flex items-center gap-2 text-primary-foreground/60 hover:text-primary-foreground text-sm mb-6 transition-colors"
                    >
                        <ArrowLeft size={16} />
                        Back
                    </button>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-6xl font-bold italic"
                    >
                        My Projects
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="text-primary-foreground/60 mt-3 text-sm md:text-base"
                    >
                        My works in the Indian Film and Advertising industries.
                    </motion.p>
                </div>
            </section>

            {/* Category Filters */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="px-6 md:px-16 py-10 flex flex-wrap gap-2 justify-center"
            >
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => {
                            setActiveCategory(cat);
                            setPlayingIndex(null);
                        }}
                        className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-300 ${
                            activeCategory === cat
                                ? "bg-primary-foreground text-foreground border-primary-foreground"
                                : "border-primary-foreground/20 text-primary-foreground/60 hover:border-primary-foreground/50 hover:text-primary-foreground"
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </motion.div>

            {/* Project Grid */}
            <div className="px-6 md:px-16 pb-20">
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project, i) => {
                            const globalIndex = getGlobalIndex(project);
                            const isPlaying = playingIndex === globalIndex;

                            return (
                                <motion.div
                                    key={project.title}
                                    layout
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.4, delay: i * 0.04 }}
                                    className="group relative overflow-hidden rounded-xl cursor-pointer"
                                >
                                    {/* Thumbnail + video container */}
                                    <div className="aspect-[4/3] overflow-hidden rounded-xl relative bg-black">
                                        {/* Thumbnail */}
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
                                                isPlaying ? "opacity-0" : "opacity-100"
                                            }`}
                                        />

                                        {/* YouTube iframe */}
                                        {project.videoType === "youtube" && project.video && (
                                            <>
                                                <iframe
                                                    src={isPlaying ? getYouTubeEmbedUrl(project.video) : undefined}
                                                    className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ${
                                                        isPlaying ? "opacity-100 z-20" : "opacity-0 -z-10 pointer-events-none"
                                                    }`}
                                                    allow="autoplay; encrypted-media; fullscreen"
                                                    allowFullScreen
                                                />
                                                {/* Close button */}
                                                {isPlaying && (
                                                    <button
                                                        onClick={handleClose}
                                                        className="absolute top-3 right-3 z-30 bg-white text-black rounded-full w-9 h-9 flex items-center justify-center hover:scale-110 transition-all duration-200 cursor-pointer shadow-lg"
                                                        aria-label="Close video"
                                                    >
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="14"
                                                            height="14"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2.5"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        >
                                                            <line x1="18" y1="6" x2="6" y2="18" />
                                                            <line x1="6" y1="6" x2="18" y2="18" />
                                                        </svg>
                                                    </button>
                                                )}
                                            </>
                                        )}

                                        {/* External link (Amazon miniTV / Hotstar / ZEE5) */}
                                        {/* {!project.video && project.link && (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                                aria-label={`Watch ${project.title}`}
                                            >
                                                <span className="bg-white text-black text-xs font-semibold px-4 py-2 rounded-full shadow-lg">
                                                    Watch Now ↗
                                                </span>
                                            </a>
                                        )} */}

                                        {/* Play button — shown when video available and not playing */}
                                        {/* {project.video && !isPlaying && (
                                            <button
                                                onClick={(e) => handlePlayClick(e, globalIndex)}
                                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 hover:bg-white cursor-pointer z-30 shadow-xl"
                                                aria-label={`Play ${project.title}`}
                                            >
                                                <div className="w-0 h-0 border-l-[14px] border-l-black border-t-[9px] border-t-transparent border-b-[9px] border-b-transparent ml-1" />
                                            </button>
                                        )} */}

                                        {/* Category badge */}
                                        <div className="absolute top-3 left-3 z-10">
                                            <span className="bg-primary-foreground/10 backdrop-blur-md text-primary-foreground text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-primary-foreground/10">
                                                {project.category}
                                            </span>
                                        </div>

                                        {/* Hover overlay */}
                                        {/* <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none" /> */}
                                    </div>

                                    {/* Info */}
                                    <div className="mt-3 px-1">
                                        <p className="text-[10px] uppercase tracking-widest text-primary-foreground/40 font-medium">
                                            {project.company}
                                        </p>
                                        <h3 className="text-sm font-semibold text-primary-foreground/90 mt-0.5 leading-snug">
                                            {project.title}
                                        </h3>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default Projects;