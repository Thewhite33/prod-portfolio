'use client'
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const categories = [
    "All",
    "Film",
    "Commercials",
    "Corporate",
    "Documentary",
    "Educational",
    "Entertainment",
    "Event",
    "Popular",
    "Interview",
    "Lifestyle",
    "Product Video",
    "Reel/Shorts",
    "Social Media",
];

interface Project {
    title: string;
    image: string;
    category: string;
    company: string;
}

const projects: Project[] = [
    { title: "Dhak Dhak", image: '/i1.jpg', category: "Film", company: "NETLFIX" },
    { title: "Choice Short Film (Hindi)", image: '/i1.jpg', category: "Entertainment", company: "BRIDGE FILM PRODUCTION" },
    { title: "Culinary Journeys", image: '/i1.jpg', category: "Commercials", company: "FRESHFOODIES" },
    { title: "EcoCharge Power Bank", image: '/i1.jpg', category: "Product Video", company: "ECOTIME" },
    { title: "EliteCorp Corporate Video", image: '/i1.jpg', category: "Corporate", company: "MARKETING DEPT" },
    { title: "Executive Insights", image: '/i1.jpg', category: "Interview", company: "BRIGHTPATH INC" },
    { title: "Fashion Brand Showcase", image: '/i1.jpg', category: "Commercials", company: "COUTURE DESIGNS" },
    { title: "GloTech Smart Home", image: '/i1.jpg', category: "Product Video", company: "GLOTECH ELECTRONICS" },
    { title: "Healthy Living Expo 2023", image: '/i1.jpg', category: "Event", company: "WELLNESWORLD GROUP" },
    { title: "InnovateTech Summit 2023", image: '/i1.jpg', category: "Event", company: "INNOVATION INC" },
    { title: "LearnTech Online Courses", image: '/i1.jpg', category: "Educational", company: "LEARNTECH ACADEMY" },
    { title: "Pixel Pioneers", image: '/i1.jpg', category: "Film", company: "PAINT MY DREAM" },
    { title: "Rising Tides", image: '/i1.jpg', category: "Documentary", company: "AWARENESS INC" },
    { title: "Scope Solar Panel System", image: '/i1.jpg', category: "Product Video", company: "RENEWABLE SOLUTIONS" },
    { title: "Shaping Tomorrow, Today", image: '/i1.jpg', category: "Corporate", company: "INNOVATORS" },
    { title: "Smart Wearables", image: '/i1.jpg', category: "Commercials", company: "TEC RODE INNOVATIONS" },
    { title: "Social Buzz Reel", image: '/i1.jpg', category: "Social Media", company: "SOCIALIZE MEDIA" },
    { title: "SunnySip Beverage Commercial", image: '/i1.jpg', category: "Commercials", company: "SUNRISE BEVERAGES INC" },
    { title: "TechConnect Expo 2023", image: '/i1.jpg', category: "Event", company: "FUTURISTIC SOLUTIONS" },
    { title: "The Timekeeper's Watch", image: '/i1.jpg', category: "Documentary", company: "CRAFTIFY" },
    { title: "Top Rooters", image: '/i1.jpg', category: "Corporate", company: "ROOT TECH" },
    { title: "Unspoken Letters - Shortfilm", image: '/i1.jpg', category: "Reel/Shorts", company: "REELTIME" },
    { title: "Urban Explorers", image: '/i1.jpg', category: "Lifestyle", company: "MOTION DAILY" },
    { title: "UrbanEats Food Delivery", image: '/i1.jpg', category: "Commercials", company: "EASYEATS INC" },
    { title: "Villa Serenity", image: '/i1.jpg', category: "Lifestyle", company: "BILLY PRODUCTION" },
    { title: "Voices of Resilience", image: '/i1.jpg', category: "Documentary", company: "RESILIENCE CINEMAS" },
    { title: "Wanderlust Chronicles", image: '/i1.jpg', category: "Entertainment", company: "TRAVELISTA FILMS" },
    { title: "Whispers in the Mist - Shortfilm", image: '/i1.jpg', category: "Film", company: "ECO INC" },
];

const Projects = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const navigate = useRouter();

    const filtered =
        activeCategory === "All"
            ? projects
            : projects.filter((p) => p.category === activeCategory);

    return (
        <div className="min-h-screen bg-foreground text-primary-foreground">
            {/* Hero */}
            <section className="relative h-[340px] md:h-[420px] overflow-hidden flex items-end">
                <img
                    src={'/i1.jpg'}
                    alt="Hero background"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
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
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-300 ${activeCategory === cat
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
                        {filtered.map((project, i) => (
                            <motion.div
                                key={project.title}
                                layout
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4, delay: i * 0.04 }}
                                className="group relative overflow-hidden rounded-xl cursor-pointer"
                            >
                                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>

                                {/* Category badge */}
                                <div className="absolute top-3 left-3 z-10">
                                    <span className="bg-primary-foreground/10 backdrop-blur-md text-primary-foreground text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-primary-foreground/10">
                                        {project.category}
                                    </span>
                                </div>

                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />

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
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default Projects;
