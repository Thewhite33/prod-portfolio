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
        {/* Logo Section */}
        <div className="text-2xl font-normal tracking-wide">
          DOP Sree
        </div>
        
        {/* Center Links */}
        <div className="hidden md:flex gap-8 items-center text-base font-medium">
          <Link 
            href="/" 
            className="text-[#ff6b35] border-b-2 border-[#ff6b35] pb-1 transition-opacity"
          >
            Home
          </Link>
          <Link 
            href="#projects" 
            className="hover:text-[#ff6b35] transition-colors pb-1"
          >
            Projects
          </Link>
          <Link 
            href="#albums" 
            className="hover:text-[#ff6b35] transition-colors pb-1"
          >
            Albums
          </Link>
          <Link 
            href="#about" 
            className="hover:text-[#ff6b35] transition-colors pb-1"
          >
            About
          </Link>
          <Link 
            href="#contact" 
            className="hover:text-[#ff6b35] transition-colors pb-1"
          >
            Contact
          </Link>
        </div>

        {/* Right Action Button (IMDb) */}
        <div className="hidden md:block">
          <Link 
            href="https://www.imdb.com" 
            target="_blank"
            className="bg-[#fccb06] text-black font-bold px-8 py-2.5 rounded-full hover:bg-[#e3b605] transition-colors"
          >
            IMDb
          </Link>
        </div>
        
        {/* Mobile Menu Icon */}
        <button className="md:hidden text-2xl">
          ☰
        </button>
      </nav>
    </>
  );
}