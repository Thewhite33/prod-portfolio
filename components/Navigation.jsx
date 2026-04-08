'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { label: 'Home', id: 'home', link: '/' },
  { label: 'Projects', id: 'project', link: '/' },
  { label: 'About', id: 'about', link: '/' },
  { label: 'Expertise', id: 'expertise', link: '/' },
  { label: 'Contact', id: 'contact', link: '/' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const pathname = usePathname();

  console.log(pathname)

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setIsScrolled(window.scrollY > heroHeight - 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- CHANGED: Tweaked Observer Logic ---
  useEffect(() => {
    const observerOptions = {
      root: null,
      // This creates a detection zone: 
      // -100px from top (accounts for nav height)
      // -40% from bottom (don't highlight next section until it's well into view)
      rootMargin: '-100px 0px -40% 0px',
      threshold: 0.1
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    NAV_ITEMS.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    // --- CHANGED: Force active state immediately on click ---
    setActiveSection(id);

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const section = document.getElementById(id);
      if (section) {
        const headerOffset = 80;
        const elementPosition = section.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 w-full px-6 md:px-8 py-4 md:py-6 z-[1000]
          flex justify-between items-center
          transition-all duration-300 ease-in-out
          ${isScrolled || isMobileMenuOpen
            ? 'bg-white text-black shadow-md'
            : 'bg-transparent text-white'
          }
        `}
      >
        <div className={`font-bold font-[Geist_Mono] text-2xl tracking-wide z-[1001] transition-colors ${isMobileMenuOpen ? 'text-black' : ''}`}>
          DOP SREE
        </div>

        <div className="hidden md:flex gap-8 items-center text-base font-medium">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              // href={`#${item.id}`}
              href={pathname === '/categories' ? `${item.link}` : `#${item.id}`}
              onClick={(e) => {
                if (pathname !== '/categories') {
                  handleScrollTo(e, item.id);
                }
              }}
              className={`
                transition-all duration-200 pb-1 border-b-2 cursor-pointer
                ${activeSection === item.id
                  ? 'text-[#ff6b35] border-[#ff6b35]'
                  : 'border-transparent hover:text-[#ff6b35]'}
              `}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="https://www.imdb.com"
            target="_blank"
            className="bg-[#fccb06] text-black font-bold px-8 py-2.5 rounded-md hover:bg-[#e3b605] transition-colors"
          >
            IMDb
          </Link>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`md:hidden text-3xl z-[1001] transition-colors ${isMobileMenuOpen ? 'text-black' : ''}`}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>

        <div
          className={`
            fixed inset-0 bg-white z-[1000] flex flex-col justify-center items-center gap-8
            transition-transform duration-300 ease-in-out md:hidden
            ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
          `}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={`#${item.id}`}
              onClick={(e) => handleScrollTo(e, item.id)}
              className={`
                text-2xl font-medium transition-colors cursor-pointer
                ${activeSection === item.id ? 'text-[#ff6b35]' : 'text-black'}
              `}
            >
              {item.label}
            </a>
          ))}

          <Link
            href="https://www.imdb.com"
            target="_blank"
            className="mt-4 bg-[#fccb06] text-black font-bold px-10 py-3 rounded-full text-lg hover:bg-[#e3b605] transition-colors"
          >
            IMDb
          </Link>
        </div>
      </nav>
    </>
  );
}