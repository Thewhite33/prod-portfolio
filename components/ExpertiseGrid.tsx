'use client'
import { motion } from "framer-motion";
import Link from "next/link";

interface ExpertiseItem {
    title: string;
    image: string;
    description: string;
}

const items: ExpertiseItem[] = [
    {
        title: "Films",
        image: 'https://m.media-amazon.com/images/M/MV5BNGRiODk4ZDYtMmFkYy00OWM0LTk0NGQtYzhmZjE5NDVjYTcxXkEyXkFqcGc@._V1_FMjpg_UX819_.jpg',
        description: "From concept to final cut, we bring cinematic stories to life with professional film production services.",
    },
    {
        title: "Documentaries",
        image: 'https://img.youtube.com/vi/LaXUi_0_AUM/maxresdefault.jpg',
        description: "Tell real stories that matter. Our documentary filmmaking captures truth with artistry and impact.",
    },
    {
        title: "Shorts & Reels",
        image: '/i1.jpg',
        description: "Quick, punchy, and shareable. We craft short-form content optimized for social platforms.",
    },
    {
        title: "Entertainment and Narrative Films",
        image: 'https://img.youtube.com/vi/gYu2dEju6bI/maxresdefault.jpg',
        description: "Compelling narratives brought to screen with creative direction and cinematic excellence.",
    },
    {
        title: "Commercials and Advertisements",
        image: 'https://img.youtube.com/vi/4F0yeejIJyU/maxresdefault.jpg',
        description: "Drive brand awareness with high-impact commercial content that resonates with your audience.",
    },
    {
        title: "Event and Live Streaming",
        image: 'https://img.youtube.com/vi/PVWWUbaIVek/maxresdefault.jpg',
        description: "Capture and share the excitement of live events with multi-camera setups and live streaming.",
    },
    {
        title: "Animation and VFX",
        image: '/i1.jpg',
        description: "Push the boundaries of reality with stunning animation and visual effects that captivate audiences.",
    },
];

const gridLayout = [
    // Row 1
    { index: 0, className: "md:col-span-4 md:row-span-1" },
    { index: 1, className: "md:col-span-3 md:row-span-1" },
    // { index: 2, className: "md:col-span-2 md:row-span-1" },
    // Row 2
    { index: 3, className: "md:col-span-2 md:row-span-1" },
    { index: 4, className: "md:col-span-3 md:row-span-1" },
    { index: 5, className: "md:col-span-2 md:row-span-1" },
    // { index: 6, className: "md:col-span-3 md:row-span-1" },
];

const ExpertiseCard = ({ item, index }: { item: ExpertiseItem; index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
            className="group relative overflow-hidden rounded-xl cursor-pointer min-h-[220px]"
        >
            {/* Image */}
            <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />

            {/* Default gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent transition-opacity duration-500 group-hover:opacity-0" />

            {/* Default title */}
            <div className="absolute bottom-0 left-0 p-5 z-10 transition-all duration-500 group-hover:opacity-0 group-hover:translate-y-2">
                <h3 className="text-sm md:text-base font-semibold text-primary-foreground leading-tight">
                    {item.title}
                </h3>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-foreground/92 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-between p-6">
                {/* Vertical grid lines */}
                <div className="absolute inset-0 flex justify-between px-6 pointer-events-none">
                    {Array.from({ length: 7 }).map((_, i) => (
                        <div
                            key={i}
                            className="w-px h-full opacity-0 group-hover:opacity-100 transition-opacity bg-primary-foreground/8"
                            style={{ transitionDelay: `${150 + i * 40}ms`, transitionDuration: "400ms" }}
                        />
                    ))}
                </div>

                {/* Title */}
                <div className="relative z-10">
                    <motion.h3
                        className="text-2xl md:text-3xl font-bold italic text-primary-foreground leading-tight"
                    >
                        {item.title}
                    </motion.h3>
                </div>

                {/* Description */}
                <p className="relative z-10 text-primary-foreground/60 text-sm md:text-base leading-relaxed translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150">
                    {item.description}
                </p>
            </div>
        </motion.div>
    );
};

const ExpertiseGrid = () => {
    return (
        <section id="expertise" className="min-h-screen font-[Poppins] flex flex-col items-center justify-center px-4 md:px-12 py-20 bg-background">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl md:text-5xl font-bold text-foreground mb-14 tracking-tight"
            >
                My Expertise
            </motion.h2>

            <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-7 gap-3">
                {gridLayout.map(({ index, className }) => (
                    <div key={index} className={className}>
                        <ExpertiseCard item={items[index]} index={index} />
                    </div>
                ))}
            </div>

            <Link href={'/categories'}>
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-14 px-8 py-3 border border-border rounded-full text-foreground text-sm font-medium hover:bg-muted transition-colors duration-300"
                >
                    Explore All Categories
                </motion.button>
            </Link>
        </section>
    );
};

export default ExpertiseGrid;
