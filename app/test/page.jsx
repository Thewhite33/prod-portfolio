'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from "framer-motion";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bebas_Neue, Italiana } from 'next/font/google';

// Font Configuration
const bebas = Bebas_Neue({
    weight: '400',
    subsets: ['latin'],
    variable: '--font-bebas',
});

const italiana = Italiana({
    weight: '400',
    subsets: ['latin'],
    variable: '--font-italiana',
});

// Data Array
const projects = [
    {
        id: 0,
        brand: "MARC JACOBS",
        catLeft: "Valentine's Day",
        catRight: "Fashion",
        img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1000&h=625&fit=crop",
        video: "https://youtu.be/0Q4yhrkwn7c?si=ID7-ymf0lyx4RAer"
    },
    {
        id: 1,
        brand: "LINVOSGES",
        catLeft: "Home Decor",
        catRight: "Lifestyle",
        img: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=1000&h=625&fit=crop",
        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
    },
    {
        id: 2,
        brand: "LUTRON",
        catLeft: "Technology",
        catRight: "Innovation",
        img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1000&h=625&fit=crop",
        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
    },
    {
        id: 3,
        brand: "BEAU MAGAZINE",
        catLeft: "Editorial",
        catRight: "Beauty",
        img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1000&h=625&fit=crop",
        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
    },
    {
        id: 4,
        brand: "L'ARTISAN PARFUMEUR",
        catLeft: "Fragrance",
        catRight: "Luxury",
        img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1000&h=625&fit=crop",
        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
    },
    {
        id: 5,
        brand: "MIU MIU",
        catLeft: "Campaign",
        catRight: "Fashion",
        img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&h=625&fit=crop",
        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
    },
    {
        id: 6,
        brand: "HERMÈS",
        catLeft: "Heritage",
        catRight: "Luxury",
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1000&h=625&fit=crop",
        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
    },
    {
        id: 7,
        brand: "LOUIS VUITTON",
        catLeft: "Travel",
        catRight: "Fashion",
        img: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=1000&h=625&fit=crop",
        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
    },
    {
        id: 8,
        brand: "BACCARAT",
        catLeft: "Crystal",
        catRight: "Luxury",
        img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1000&h=625&fit=crop",
        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4"
    },
    {
        id: 9,
        brand: "PUSSPUSS MAGAZINE",
        catLeft: "Editorial",
        catRight: "Culture",
        img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1000&h=625&fit=crop",
        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
    }
];

export default function SelectedWorks() {
    const mainContainerRef = useRef(null);
    const galleryRef = useRef(null);
    const indexContainerRef = useRef(null);
    const indexNumberRef = useRef(null);
    const categoryLeftRef = useRef(null);
    const categoryRightRef = useRef(null);
    const brandRefs = useRef([]);
    const projectRefs = useRef([]);
    const videoRefs = useRef([]);
    const mediaRefs = useRef([]);

    const [playingIndex, setPlayingIndex] = useState(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {

            // 1. The "Traveler" Number Animation
            // This still works with Sticky! It moves the number inside the sticky container.
            if (indexContainerRef.current && galleryRef.current) {
                gsap.to(indexContainerRef.current, {
                    y: () => window.innerHeight - 300, // Travel distance
                    ease: "none",
                    scrollTrigger: {
                        trigger: galleryRef.current, // Start moving when gallery starts
                        start: "top top",
                        end: "bottom bottom",
                        scrub: true,
                    }
                });
            }

            // 2. Project Item Animations
            projectRefs.current.forEach((item, i) => {
                if (!item) return;
                const media = mediaRefs.current[i];

                gsap.to(media, {
                    opacity: 1,
                    scale: 1,
                    duration: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: item,
                        start: "top 85%",
                        end: "top 35%",
                        scrub: 1,
                    }
                });

                // 3. Update UI Contents
                ScrollTrigger.create({
                    trigger: item,
                    start: "top 55%",
                    end: "bottom 45%",
                    onEnter: () => updateUI(i),
                    onEnterBack: () => updateUI(i),
                });
            });
        }, mainContainerRef);

        return () => ctx.revert();
    }, []);

    const updateUI = (index) => {
        const project = projects[index];

        // Update Index Number
        if (indexNumberRef.current) {
            gsap.to(indexNumberRef.current, {
                opacity: 0,
                y: -10,
                duration: 0.2,
                onComplete: () => {
                    indexNumberRef.current.textContent = String(index + 1).padStart(2, '0');
                    gsap.to(indexNumberRef.current, {
                        opacity: 1,
                        y: 0,
                        duration: 0.2
                    });
                }
            });
        }

        // Update Brand List
        brandRefs.current.forEach((brand, i) => {
            if (brand) {
                if (i === index) {
                    brand.classList.add('opacity-100');
                    brand.classList.remove('opacity-30');
                } else {
                    brand.classList.remove('opacity-100');
                    brand.classList.add('opacity-30');
                }
            }
        });

        // Update Categories
        if (categoryLeftRef.current && categoryRightRef.current) {
            gsap.to([categoryLeftRef.current, categoryRightRef.current], {
                opacity: 0,
                duration: 0.2,
                onComplete: () => {
                    categoryLeftRef.current.textContent = project.catLeft;
                    categoryRightRef.current.textContent = project.catRight;

                    gsap.to([categoryLeftRef.current, categoryRightRef.current], {
                        opacity: 1,
                        duration: 0.2
                    });
                }
            });
        }
    };

    const handlePlayButtonClick = (e, index) => {
        e.stopPropagation(); // Prevent event bubbling
        const video = videoRefs.current[index];

        if (playingIndex !== null && videoRefs.current[playingIndex]) {
            videoRefs.current[playingIndex].pause();
        }

        if (video) {
            video.play();
            setPlayingIndex(index);
        }
    };

    const handleVideoClick = (e, index) => {
        e.stopPropagation();
        const video = videoRefs.current[index];
        if (video) {
            video.pause();
            setPlayingIndex(null);
        }
    };

    const handleVideoEnd = (index) => {
        setPlayingIndex(null);
        if (videoRefs.current[index]) {
            videoRefs.current[index].currentTime = 0;
        }
    };

    return (
        <div
            ref={mainContainerRef}
            id="project"
            className={`gallery-section ${bebas.variable} ${italiana.variable} bg-[#f5f5f5] text-black min-h-screen font-bebas relative z-10`}
        >
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl pt-32 text-center -mb-20 md:text-5xl font-bold text-foreground tracking-tight"
            >
                SELECTED WORKS
            </motion.h2>
            {/* Background Lines (Absolute to this section, so they don't bleed) */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-[0.05] pointer-events-none overflow-hidden">
                <div className="absolute w-[200%] h-[1px] bg-black top-[30%] -left-[50%] -rotate-[15deg] origin-center" />
                <div className="absolute w-[200%] h-[1px] bg-black top-[70%] -left-[50%] -rotate-[15deg] origin-center" />
            </div>


            <div className="sticky top-0 left-0 w-full h-screen pointer-events-none z-20 flex flex-col justify-between overflow-hidden">

                {/* Top UI Layer (Brands & Categories) */}
                <div className="w-full h-full relative">

                    {/* Traveling Index Counter - top-32 to clear navbar */}
                    <div
                        ref={indexContainerRef}
                        className="absolute top-32 left-8  z-[50] flex flex-row items-end font-normal pointer-events-none"
                    >
                        <span ref={indexNumberRef} className="text-[clamp(3rem,6vw,6rem)] leading-[0.8] block">01</span>
                        <span className="text-[clamp(1.5rem,3vw,3rem)] leading-[1] opacity-60 ml-1 block pb-1">/10</span>
                    </div>

                    {/* Brand List - Pinned Right */}
                    <div className="absolute transition-all duration-500
            bottom-4 right-4 grid grid-cols-2 gap-x-4 gap-y-1 text-left
            lg:top-1/2 lg:bottom-auto lg:right-8 lg:-translate-y-1/2 lg:block lg:text-right"
                    >
                        {projects.map((project, i) => (
                            <div
                                key={project.id}
                                ref={(el) => (brandRefs.current[i] = el)}
                                className={`text-[clamp(0.9rem,2vw,2rem)] lg:text-[clamp(1.2rem,2vw,2rem)] font-normal tracking-wide transition-opacity text-[#ff6b35] duration-500 mb-0 lg:mb-1
                  ${i === 0 ? 'opacity-100' : 'opacity-30'}`}
                            >
                                {project.brand}
                            </div>
                        ))}
                    </div>

                    {/* Category Left */}


                    {/* Category Right */}

                </div>
            </div>

            {/* Intro Spacer - Height of 15vh pushes the gallery down slightly */}
            <div className="h-[15vh] w-full" />

            <section ref={galleryRef} className="relative w-full z-10 -mt-[100vh]">

                {projects.map((project, i) => (
                    <div
                        key={project.id}
                        ref={(el) => (projectRefs.current[i] = el)}
                        className="w-full py-[5vh] flex justify-center items-center relative"
                    >
                        <div
                            ref={(el) => (mediaRefs.current[i] = el)}
                            className="relative w-[90%] md:w-[75%] lg:w-[55%] max-w-[900px] aspect-[16/10] overflow-hidden bg-black shadow-[0_20px_60px_rgba(0,0,0,0.15)] opacity-0 scale-75 group pointer-events-auto"
                        >
                            <img
                                src={project.img}
                                alt={project.brand}
                                className={`absolute top-0 left-0 w-full h-full object-cover block transition-opacity duration-500 z-10
                  ${playingIndex === i ? 'opacity-0' : 'opacity-100'}`}
                            />

                            <video
                                ref={(el) => (videoRefs.current[i] = el)}
                                preload="none"
                                onEnded={() => handleVideoEnd(i)}
                                onClick={(e) => handleVideoClick(e, i)}
                                className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500
                  ${playingIndex === i ? 'opacity-100 pointer-events-auto cursor-pointer z-20' : 'opacity-0 pointer-events-none invisible -z-10'}`}
                            >
                                <source src={project.id === 0 ? "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" : project.video} type="video/mp4" />
                            </video>

                            <button
                                onClick={(e) => handlePlayButtonClick(e, i)}
                                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                  w-[60px] h-[60px] lg:w-[80px] lg:h-[80px] 
                  bg-white/90 rounded-full flex items-center justify-center 
                  transition-all duration-500 hover:scale-110 hover:bg-white cursor-pointer z-30
                  ${playingIndex === i ? 'opacity-20' : 'opacity-100'}`}
                            >
                                <div className="w-0 h-0 border-l-[15px] lg:border-l-[20px] border-l-black border-t-[9px] lg:border-t-[12px] border-t-transparent border-b-[9px] lg:border-b-[12px] border-b-transparent ml-1" />
                            </button>
                        </div>
                    </div>
                ))}
            </section>


        </div>
    );
}