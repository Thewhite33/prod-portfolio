//@ts-nocheck
import React, { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';


const items = [
    { title: "Cinematography", src: "/i1.jpg" },
    { title: "Color Grading", src: "/marquee-hover.jpg" },
    { title: "Framing", src: "/i1.jpg" },
    { title: "Photography", src: "/marquee-hover.jpg" },
    { title: "Advertising", src: "/i1.jpg" },
];

const MarqueeWithHover = () => {
    // 2. Change state to track the active image URL instead of a boolean
    const [activeImage, setActiveImage] = useState(null);
    
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springConfig = { stiffness: 150, damping: 15 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        // Offset by 100px (half of image width) to center it
        mouseX.set(e.clientX - rect.left - 100);
        mouseY.set(e.clientY - rect.top - 100);
    };

    return (
        <section
            className="py-16 bg-neutral-900 overflow-hidden relative z-10 cursor-none"
            onMouseMove={handleMouseMove}
        >
            {/* 3. The Floating Image Component */}
            <motion.div
                className="pointer-events-none absolute z-20 w-[200px] h-[200px] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10"
                style={{ x: springX, y: springY }}
                // Animate opacity based on whether activeImage exists
                animate={{ 
                    opacity: activeImage ? 1 : 0, 
                    scale: activeImage ? 1 : 0.6,
                    rotate: activeImage ? -6 : 0
                }}
                transition={{ 
                    type: "spring", 
                    stiffness: 200, 
                    damping: 20,
                    opacity: { duration: 0.2 } 
                }}
            >
                {/* Ensure we only render the img tag if there is a source to prevent empty borders */}
                {activeImage && (
                    <img 
                        src={activeImage} 
                        alt="Preview" 
                        className="w-full h-full object-cover" 
                    />
                )}
            </motion.div>

            {/* Marquee Content */}
            <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="flex gap-12 whitespace-nowrap"
            >
                {/* Repeat the list twice for seamless looping */}
                {[...Array(2)].map((_, i) => (
                    <div key={i} className="flex items-center gap-12 text-4xl md:text-6xl font-display font-bold text-neutral-600">
                        {/* 4. Map through your items array */}
                        {items.map((item, index) => (
                            <div 
                                key={index} 
                                className="relative flex items-center gap-12 group"
                            >
                                <span 
                                    className="cursor-pointer transition-colors duration-300 hover:text-white"
                                    // 5. Set active image on hover
                                    onMouseEnter={() => setActiveImage(item.src)}
                                    onMouseLeave={() => setActiveImage(null)}
                                >
                                    {item.title}
                                </span>
                                <span className="text-neutral-700">•</span>
                            </div>
                        ))}
                    </div>
                ))}
            </motion.div>
        </section>
    );
};

export default MarqueeWithHover;