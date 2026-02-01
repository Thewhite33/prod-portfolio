'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setIsScrolled(window.scrollY > heroHeight - 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Navigation */}
      <nav 
        className={`
          fixed top-0 left-0 w-full px-8 py-6 z-[1000]
          flex justify-between items-center
          transition-all duration-300 ease-in-out
          ${isScrolled 
            ? 'bg-white text-black shadow-sm' 
            : 'bg-transparent text-white'
          }
        `}
      >
        <div className="text-2xl font-bold tracking-tight capitalize">
          Prototype
        </div>
        
        <div className="hidden md:flex gap-10 items-center">
          <Link 
            href="#works" 
            className="text-sm font-normal tracking-[0.15em] uppercase hover:opacity-70 transition-opacity"
          >
            WORKS
          </Link>
          <Link 
            href="#about" 
            className="text-sm font-normal tracking-[0.15em] uppercase hover:opacity-70 transition-opacity"
          >
            ABOUT
          </Link>
          <Link 
            href="#contact" 
            className="text-sm font-normal tracking-[0.15em] uppercase hover:opacity-70 transition-opacity"
          >
            CONTACT
          </Link>
          <div className="flex gap-2 items-center text-sm tracking-[0.15em] uppercase">
            <Link href="#ig" className="hover:opacity-70 transition-opacity">IG</Link>
            <span>/</span>
            <Link href="#yt" className="hover:opacity-70 transition-opacity">YT</Link>
          </div>
        </div>
        
        <button className="md:hidden text-2xl">
          ☰
        </button>
      </nav>

      {/* Scroll Arrow Button */}
      {/* <div 
        onClick={scrollToTop}
        className={`
          fixed top-6 right-8 w-12 h-12 z-[1000]
          rounded-lg cursor-pointer
          flex items-center justify-center
          transition-all duration-300 ease-in-out
          ${isScrolled
            ? 'bg-black/5 border-2 border-black/20 hover:bg-black/10 hover:border-black/40'
            : 'bg-white/10 border-2 border-white/30 hover:bg-white/20 hover:border-white/50'
          }
        `}
      >
        <svg 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
          className={`w-5 h-5 ${isScrolled ? 'fill-black' : 'fill-white'}`}
        >
          <path d="M7 14l5-5 5 5z"/>
        </svg>
      </div> */}
    </>
  );
}