'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SmoothScrolling({ children }) {
    useEffect(() => {
        // 1. Initialize Lenis
        const lenis = new Lenis({
            duration: 1.2, // Control the speed (default is 1.0)
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Linear-like easing
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            smoothTouch: false, // Keep false for native touch feel on mobile
        });

        // 2. Register GSAP ScrollTrigger
        gsap.registerPlugin(ScrollTrigger);

        // 3. Connect Lenis to ScrollTrigger
        // Update ScrollTrigger whenever Lenis scrolls
        lenis.on('scroll', ScrollTrigger.update);

        // 4. Drive Lenis via GSAP's Ticker
        // This ensures they share the same animation frame, preventing lag/jitter
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        // 5. Disable GSAP lag smoothing
        // This prevents GSAP from trying to "catch up" if frames drop, which causes jumps
        gsap.ticker.lagSmoothing(0);

        // Cleanup
        return () => {
            gsap.ticker.remove((time) => lenis.raf(time * 1000));
            lenis.destroy();
        };
    }, []);

    return (
        // Lenis works on the HTML/Body, so we just wrap content
        <div className="w-full min-h-screen">
            {children}
        </div>
    );
}