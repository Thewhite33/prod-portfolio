'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from "framer-motion";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bebas_Neue, Italiana } from 'next/font/google';
import Link from 'next/link';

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
        brand: "Dhak Dhak",
        img: "https://m.media-amazon.com/images/M/MV5BNGRiODk4ZDYtMmFkYy00OWM0LTk0NGQtYzhmZjE5NDVjYTcxXkEyXkFqcGc@._V1_FMjpg_UX819_.jpg",
        video: "https://www.youtube.com/watch?v=A33H3ddSOcM",
        videoType: "youtube"
    },
    {
        id: 1,
        brand: "NUSH Athleisure",
        catLeft: "Home Decor",
        catRight: "Lifestyle",
        img: "https://i.ytimg.com/vi/4F0yeejIJyU/maxresdefault.jpg",
        video: "https://www.youtube.com/watch?v=4F0yeejIJyU",
        videoType: "youtube"
    },
    {
        id: 2,
        brand: "Lavie Love List",
        catLeft: "Technology",
        catRight: "Innovation",
        img: "https://img.youtube.com/vi/TyfJGIIMGXE/maxresdefault.jpg",
        video: "https://www.youtube.com/watch?v=TyfJGIIMGXE",
        videoType: "youtube"
    },
    {
        id: 3,
        brand: "Melorra Jewellery",
        catLeft: "Editorial",
        catRight: "Beauty",
        img: "https://img.youtube.com/vi/mAWqHr8gRdQ/maxresdefault.jpg",
        video: "https://www.youtube.com/watch?v=mAWqHr8gRdQ",
        videoType: "youtube"
    },
    {
        id: 4,
        brand: "Mathrubhumi Football",
        catLeft: "Fragrance",
        catRight: "Luxury",
        img: "https://img.youtube.com/vi/pnDCG4w-vzQ/maxresdefault.jpg",
        video: "https://www.youtube.com/watch?v=pnDCG4w-vzQ",
        videoType: "youtube"
    },
    {
        id: 5,
        brand: "Green Valley",
        catLeft: "Campaign",
        catRight: "Fashion",
        img: "https://img.youtube.com/vi/10GWYCt8DDM/maxresdefault.jpg",
        video: "https://www.youtube.com/watch?v=10GWYCt8DDM",
        videoType: "youtube"
    },
    {
        id: 6,
        brand: "UST Global",
        catLeft: "Heritage",
        catRight: "Luxury",
        img: "https://img.youtube.com/vi/PVWWUbaIVek/maxresdefault.jpg",
        video: "https://www.youtube.com/watch?v=PVWWUbaIVek",
        videoType: "youtube"
    },
    {
        id: 7,
        brand: "Tere Labh Pe",
        catLeft: "Travel",
        catRight: "Fashion",
        img: "https://img.youtube.com/vi/neFSdEeukrs/maxresdefault.jpg",
        video: "https://www.youtube.com/watch?v=neFSdEeukrs",
        videoType: "youtube"
    },
    {
        id: 8,
        brand: "Meri Akhiyaan",
        catLeft: "Crystal",
        catRight: "Luxury",
        img: "https://img.youtube.com/vi/CAJa4QtfFVY/maxresdefault.jpg",
        video: "https://www.youtube.com/watch?v=CAJa4QtfFVY",
        videoType: "youtube"
    },
    {
        id: 9,
        brand: "Roz Roz Tumko",
        catLeft: "Editorial",
        catRight: "Culture",
        img: "https://img.youtube.com/vi/nm1KotYdngc/maxresdefault.jpg",
        video: "https://www.youtube.com/watch?v=nm1KotYdngc",
        videoType: "youtube"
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

    // Handles both youtu.be shortlinks and full youtube.com/watch?v= URLs
    const getYouTubeEmbedUrl = (url) => {
        let id;
        if (url.includes("youtu.be/")) {
            id = url.split("youtu.be/")[1]?.split("?")[0];
        } else if (url.includes("watch?v=")) {
            id = new URLSearchParams(url.split("?")[1]).get("v");
        }
        return `https://www.youtube.com/embed/${id}?autoplay=1&mute=0&controls=1&rel=0`;
    };

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {

            // 1. The "Traveler" Number Animation
            if (indexContainerRef.current && galleryRef.current) {
                gsap.to(indexContainerRef.current, {
                    y: () => window.innerHeight - 300,
                    ease: "none",
                    scrollTrigger: {
                        trigger: galleryRef.current,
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
        e.stopPropagation();

        // If same item is playing, toggle it off
        if (playingIndex === index) {
            // Stop MP4 if applicable
            if (!projects[index].videoType && videoRefs.current[index]) {
                videoRefs.current[index]?.pause?.();
            }
            setPlayingIndex(null);
            return;
        }

        // Stop previously playing MP4 (YouTube stops automatically when src clears via state)
        if (playingIndex !== null) {
            const prevProject = projects[playingIndex];
            if (!prevProject.videoType && videoRefs.current[playingIndex]) {
                videoRefs.current[playingIndex]?.pause?.();
            }
        }

        setPlayingIndex(index);
    };

    const handleCloseYouTube = (e, index) => {
        e.stopPropagation();
        setPlayingIndex(null);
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
        <>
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
                    className="text-3xl font-[Poppins] pt-32 text-center -mb-20 md:text-5xl font-bold text-foreground tracking-tight"
                >
                    PROJECTS
                </motion.h2>

                {/* Background Lines */}
                <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-[0.05] pointer-events-none overflow-hidden">
                    <div className="absolute w-[200%] h-[1px] bg-black top-[30%] -left-[50%] -rotate-[15deg] origin-center" />
                    <div className="absolute w-[200%] h-[1px] bg-black top-[70%] -left-[50%] -rotate-[15deg] origin-center" />
                </div>

                {/* Sticky UI Layer */}
                <div className="sticky top-0 left-0 w-full h-screen pointer-events-none z-20 flex flex-col justify-between overflow-hidden">
                    <div className="w-full h-full relative">

                        {/* Traveling Index Counter */}
                        <div
                            ref={indexContainerRef}
                            className="hidden absolute top-32 left-8 z-[50] md:flex flex-row items-end font-normal pointer-events-none"
                        >
                            <span ref={indexNumberRef} className="text-[clamp(3rem,6vw,6rem)] leading-[0.8] block">01</span>
                            <span className="text-[clamp(1.5rem,3vw,3rem)] leading-[1] opacity-60 ml-1 block pb-1">/10</span>
                        </div>

                        {/* Brand List - Pinned Right */}
                        <div className="hidden absolute transition-all duration-500
                        bottom-4 right-4 md:grid grid-cols-2 gap-x-4 gap-y-1 text-left
                        lg:top-1/2 lg:bottom-auto lg:right-8 lg:-translate-y-1/2 lg:block lg:text-right"
                        >
                            {projects.map((project, i) => (
                                <div
                                    key={project.id}
                                    ref={(el) => (brandRefs.current[i] = el)}
                                    className={`text-[clamp(0.9rem,2vw,2rem)]  lg:text-[clamp(1.2rem,2vw,2rem)] tracking-tighter transition-opacity text-[#ff6b35] duration-500 mb-0 lg:mb-1
                                    ${i === 0 ? 'opacity-100' : 'opacity-30'}`}
                                >
                                    {project.brand}
                                </div>
                            ))}
                        </div>

                    </div>
                </div>

                {/* Intro Spacer */}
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
                                {/* Thumbnail Image */}
                                <img
                                    src={project.img}
                                    alt={project.brand}
                                    className={`absolute top-0 left-0 w-full h-full object-cover block transition-opacity duration-500 z-10
                                    ${playingIndex === i ? 'opacity-0' : 'opacity-100'}`}
                                />

                                {/* YouTube iframe player */}
                                {project.videoType === "youtube" && (
                                    <>
                                        <iframe
                                            src={playingIndex === i ? getYouTubeEmbedUrl(project.video) : null}
                                            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500
                                            ${playingIndex === i ? 'opacity-100 z-20' : 'opacity-0 -z-10 pointer-events-none'}`}
                                            allow="autoplay; encrypted-media; fullscreen"
                                            allowFullScreen
                                        />
                                        {/* Close button — needed because iframe blocks pointer events */}
                                        {playingIndex === i && (
                                            <button
                                                onClick={(e) => handleCloseYouTube(e, i)}
                                                className="absolute top-3 right-3 z-30 bg-white  text-black rounded-full w-12 h-12 flex items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer"
                                                aria-label="Close video"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="18"
                                                    height="18"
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

                                {/* MP4 video player */}
                                {!project.videoType && (
                                    <video
                                        ref={(el) => (videoRefs.current[i] = el)}
                                        preload="none"
                                        onEnded={() => handleVideoEnd(i)}
                                        onClick={(e) => handleVideoClick(e, i)}
                                        className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500
                                        ${playingIndex === i ? 'opacity-100 pointer-events-auto cursor-pointer z-20' : 'opacity-0 pointer-events-none invisible -z-10'}`}
                                    >
                                        <source src={project.video} type="video/mp4" />
                                    </video>
                                )}

                                {/* Play button — hidden when YouTube is actively playing (iframe blocks it) */}
                                <button
                                    onClick={(e) => handlePlayButtonClick(e, i)}
                                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                                    w-[60px] h-[60px] lg:w-[80px] lg:h-[80px]
                                    bg-white/90 rounded-full flex items-center justify-center
                                    transition-all duration-500 hover:scale-110 hover:bg-white cursor-pointer
                                    ${playingIndex === i && project.videoType === 'youtube' ? 'opacity-0 pointer-events-none z-10' : 'z-30'}
                                    ${playingIndex === i && !project.videoType ? 'opacity-20' : ''}
                                    ${playingIndex !== i ? 'opacity-100' : ''}`}
                                >
                                    <div className="w-0 h-0 border-l-[15px] lg:border-l-[20px] border-l-black border-t-[9px] lg:border-t-[12px] border-t-transparent border-b-[9px] lg:border-b-[12px] border-b-transparent ml-1" />
                                </button>
                            </div>
                        </div>
                    ))}
                </section>


            </div>
            <div className='flex justify-center pb-5 bg-[#f5f5f5]'>
                <Link href={'/categories'}>
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className="mt-14 cursor-pointer px-8 py-3 border-2 text-white bg-[#ff6b35] border-[#ff6b35] rounded-full text-xl font-medium transition-colors duration-300"
                    >
                        View all Projects
                    </motion.button>
                </Link>
            </div>
        </>
    );
}