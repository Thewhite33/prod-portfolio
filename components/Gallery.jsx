'use client';

import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectItem from './ProjectItem';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}


const projects = [
  {
    id: 0,
    title: 'Marc Jacobs',
    brand: 'MARC JACOBS',
    categoryLeft: "Valentine's Day",
    categoryRight: 'Fashion',
    imageSrc: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1000&h=625&fit=crop',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
  },
  {
    id: 1,
    title: 'Linvosges',
    brand: 'LINVOSGES',
    categoryLeft: 'Home Decor',
    categoryRight: 'Lifestyle',
    imageSrc: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=1000&h=625&fit=crop',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4'
  },
  {
    id: 2,
    title: 'Lutron',
    brand: 'LUTRON',
    categoryLeft: 'Technology',
    categoryRight: 'Innovation',
    imageSrc: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1000&h=625&fit=crop',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
  },
  {
    id: 3,
    title: 'Beau Magazine',
    brand: 'BEAU MAGAZINE',
    categoryLeft: 'Editorial',
    categoryRight: 'Beauty',
    imageSrc: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1000&h=625&fit=crop',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'
  },
  {
    id: 4,
    title: "L'Artisan Parfumeur",
    brand: "L'ARTISAN PARFUMEUR",
    categoryLeft: 'Fragrance',
    categoryRight: 'Luxury',
    imageSrc: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1000&h=625&fit=crop',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4'
  },
  {
    id: 5,
    title: 'Miu Miu',
    brand: 'MIU MIU',
    categoryLeft: 'Campaign',
    categoryRight: 'Fashion',
    imageSrc: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&h=625&fit=crop',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4'
  },
  {
    id: 6,
    title: 'Hermès',
    brand: 'HERMÈS',
    categoryLeft: 'Heritage',
    categoryRight: 'Luxury',
    imageSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1000&h=625&fit=crop',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4'
  },
  {
    id: 7,
    title: 'Louis Vuitton',
    brand: 'LOUIS VUITTON',
    categoryLeft: 'Travel',
    categoryRight: 'Fashion',
    imageSrc: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=1000&h=625&fit=crop',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4'
  },
  {
    id: 8,
    title: 'Baccarat',
    brand: 'BACCARAT',
    categoryLeft: 'Crystal',
    categoryRight: 'Luxury',
    imageSrc: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1000&h=625&fit=crop',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4'
  },
  {
    id: 9,
    title: 'Pusspuss Magazine',
    brand: 'PUSSPUSS MAGAZINE',
    categoryLeft: 'Editorial',
    categoryRight: 'Culture',
    imageSrc: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1000&h=625&fit=crop',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4'
  }
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentCategoryLeft, setCurrentCategoryLeft] = useState(projects[0].categoryLeft);
  const [currentCategoryRight, setCurrentCategoryRight] = useState(projects[0].categoryRight);

  useEffect(() => {
    const items = document.querySelectorAll('[data-index]');
    
    items.forEach((item, i) => {
      const media = item.querySelector('[data-media="true"]');
      
      if (media) {
        gsap.to(media, {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
            end: "top 30%",
            scrub: 1,
          }
        });
      }
      
      ScrollTrigger.create({
        trigger: item,
        start: "top 60%",
        end: "bottom 40%",
        onEnter: () => updateUI(i),
        onEnterBack: () => updateUI(i),
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const updateUI = (index) => {
    setCurrentIndex(index);
    setCurrentCategoryLeft(projects[index].categoryLeft);
    setCurrentCategoryRight(projects[index].categoryRight);
  };

  const handleMediaClick = () => {
    const allVideos = document.querySelectorAll('video');
    allVideos.forEach(video => video.pause());
  };

  return (
    <section 
      className="relative bg-[#f5f5f5] pt-[5vh] z-10 gallery-section" 
      id="works"
    >
      {/* Fixed Index */}
      <div className="fixed top-8 left-12 z-[900] text-[clamp(2.5rem,5vw,5rem)] font-normal leading-[0.85] text-black opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
        <span className="block transition-opacity duration-300">
          {String(currentIndex + 1).padStart(2, '0')}
        </span>
        <span className="inline text-[clamp(1.2rem,2.5vw,2.5rem)]">
          /10
        </span>
      </div>
      
      {/* Fixed Brand List */}
      <div className="fixed top-1/2 right-12 -translate-y-1/2 z-[900] text-right opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
        {projects.map((project, i) => (
          <div 
            key={project.id}
            className={`
              text-[clamp(1.1rem,1.8vw,1.8rem)] font-normal tracking-[0.08em] mb-1.5 leading-tight
              transition-opacity duration-500 text-black
              ${i === currentIndex ? 'opacity-100' : 'opacity-30'}
            `}
          >
            {project.brand}
          </div>
        ))}
      </div>
      
      {/* Category labels */}
      <div className="fixed top-1/2 left-[3%] -translate-y-1/2 z-[900] font-['Italiana'] text-[clamp(0.9rem,1.2vw,1.2rem)] italic text-black pointer-events-none opacity-100 transition-opacity duration-500">
        {currentCategoryLeft}
      </div>
      <div className="fixed top-1/2 right-[3%] -translate-y-1/2 z-[900] font-['Italiana'] text-[clamp(0.9rem,1.2vw,1.2rem)] italic text-black pointer-events-none opacity-100 transition-opacity duration-500">
        {currentCategoryRight}
      </div>
      
      {/* Gallery */}
      <div className="relative z-1">
        {projects.map((project) => (
          <ProjectItem
            key={project.id}
            index={project.id}
            imageSrc={project.imageSrc}
            videoSrc={project.videoSrc}
            title={project.title}
            categoryLeft={project.categoryLeft}
            categoryRight={project.categoryRight}
            onMediaClick={handleMediaClick}
          />
        ))}
      </div>
    </section>
  );
}