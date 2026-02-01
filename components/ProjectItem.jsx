'use client';

import { useRef, useState } from 'react';

export default function ProjectItem({
  index,
  imageSrc,
  videoSrc,
  title,
  categoryLeft,
  categoryRight,
  onMediaClick
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const handleClick = () => {
    if (isPlaying) {
      videoRef.current?.pause();
      setIsPlaying(false);
    } else {
      onMediaClick();
      videoRef.current?.play();
      setIsPlaying(true);
    }
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      className="h-[85vh] flex justify-center items-center relative mb-[5vh]"
      data-index={index}
      data-cat-left={categoryLeft}
      data-cat-right={categoryRight}
    >
      <div
        className="w-[55%] max-w-[900px] aspect-[16/10] overflow-hidden bg-black shadow-[0_20px_60px_rgba(0,0,0,0.15)] opacity-0 scale-75 cursor-pointer relative"
        onClick={handleClick}
        data-media="true"
      >
        <img
          src={imageSrc}
          alt={title}
          className={`w-full h-full object-cover block transition-opacity duration-300 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}
        />
        <video
          ref={videoRef}
          preload="metadata"
          onEnded={handleVideoEnd}
          className={`absolute top-0 left-0 w-full h-full object-cover pointer-events-none transition-opacity duration-300 ${isPlaying ? 'opacity-100 pointer-events-auto' : 'opacity-0'}`}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>

        {/* Play button */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/90 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 z-10 hover:scale-110 hover:bg-white ${isPlaying ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <div className="w-0 h-0 border-l-[20px] border-l-black border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent ml-1.5" />
        </div>
      </div>
    </div>
  );
}