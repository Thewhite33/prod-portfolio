'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader() {
    const [counter, setCounter] = useState(0);
    const containerRef = useRef(null);
    const counterRef = useRef(null);
    const isLoadedRef = useRef(false); // Tracks actual window load status

    useEffect(() => {
        // 1. Check if page is already loaded (fast connections/cached)
        if (document.readyState === 'complete') {
            isLoadedRef.current = true;
        } else {
            // 2. Otherwise, listen for the native 'load' event
            const handleLoad = () => {
                isLoadedRef.current = true;
            };
            window.addEventListener('load', handleLoad);

            // Cleanup listener
            return () => window.removeEventListener('load', handleLoad);
        }
    }, []);

    useEffect(() => {
        // 3. The Logic Loop
        const interval = setInterval(() => {
            setCounter((prev) => {
                const isLoaded = isLoadedRef.current;

                // If page is fully loaded, increment fast to 100
                if (isLoaded) {
                    if (prev < 100) return prev + 2; // Fast finish
                    clearInterval(interval);
                    return 100;
                }

                // If NOT loaded yet:
                // Increment slowly up to 90, then STALL
                else {
                    if (prev < 90) return prev + 1; // Normal speed
                    return prev; // STALL at 90 until 'load' event fires
                }
            });
        }, 20); // Base tick speed

        // 4. Exit Animation (Triggered exactly at 100)
        if (counter === 100) {
            const tl = gsap.timeline();

            // Fade out number
            tl.to(counterRef.current, {
                opacity: 0,
                duration: 0.5,
                ease: 'power2.out',
            })
                // Slide curtain up to reveal site
                .to(containerRef.current, {
                    y: '-100%',
                    duration: 1.2,
                    ease: 'power4.inOut',
                    // Optional: ensure body scroll is unlocked if you locked it
                });
        }

        return () => clearInterval(interval);
    }, [counter]);

    return (
        <div
            ref={containerRef}
            className="fixed top-0 left-0 w-full h-screen bg-black z-[9999] flex justify-end items-end p-8 md:p-16 text-white overflow-hidden pointer-events-none"
        >
            <div
                ref={counterRef}
                className="text-[clamp(4rem,10vw,10rem)] leading-none font-bebas font-bold"
            >
                {counter}%
            </div>
        </div>
    );
}