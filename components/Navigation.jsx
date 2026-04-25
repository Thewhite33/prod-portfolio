'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Folder,
  User,
  Mail,
  Phone,
  Instagram,
  Linkedin,
  Github,
  Facebook,
  Twitter
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', id: 'home', link: '/', icon: Home, hasLink: false },
  { label: 'Projects', id: 'project', link: '/categories', icon: Folder, hasLink: true },
  { label: 'About', id: 'about', link: '/about', icon: User, hasLink: true },
  { label: 'Contact', id: 'contact', link: '/', icon: Mail, hasLink: false },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight - 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    setIsOpen(false);

    if (pathname !== '/') {
      // Not on home page — navigate there with a scrollTo query param
      router.push(`/?scrollTo=${id}`);
      return;
    }

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const section = document.getElementById(id);
      if (section) {
        const offset = 80;
        const pos =
          section.getBoundingClientRect().top + window.scrollY - offset;

        window.scrollTo({ top: pos, behavior: 'smooth' });
      }
    }
  };

  const drawer = {
    hidden: { x: '100%' },
    visible: {
      x: 0,
      transition: { type: 'spring', stiffness: 120, damping: 20 },
    },
    exit: { x: '100%', transition: { duration: 0.25 } },
  };

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`
          font-[Poppins]
          fixed top-0 left-0 w-full px-6 py-4 z-[1000]
          flex justify-between items-center transition-all
          ${isScrolled
            ? 'bg-white text-black shadow-md'
            : 'bg-transparent text-white'
          }
        `}
      >
        <Link href="/">
          <div className="text-2xl font-semibold">DOP SREE</div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            item.hasLink ? (
              <Link key={item.label} href={item.link}>
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href="#"
                onClick={(e) => handleScrollTo(e, item.id)}
              >
                {item.label}
              </a>
            )
          ))}
          <Link
            href="https://www.imdb.com/name/nm7760250/?ref_=fn_t_1"
            target="_blank"
            className="bg-[#fccb06] hidden md:block text-black font-bold px-8 py-2.5 rounded-md hover:bg-[#e3b605] transition-colors"
          >
            IMDb
          </Link>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden text-3xl"
        >
          ☰
        </button>
      </nav>

      {/* DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[999]"
              onClick={() => setIsOpen(false)}
            />

            {/* PANEL */}
            <motion.div
              variants={drawer}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 h-full w-[85%] max-w-sm 
              bg-white z-[1000] shadow-2xl flex flex-col"
            >
              {/* HEADER */}
              <div className="bg-[#1f2a37] text-white p-6 flex justify-between items-center">
                <span className="text-lg font-[Poppins] font-semibold tracking-wide">
                  NAVIGATION
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* CONTENT */}
              <div className="flex-1 flex flex-col justify-between p-6">

                {/* NAV ITEMS */}
                <div className="flex flex-col font-[Poppins] gap-2">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.label}
                        href={item.hasLink ? item.link : '#'}
                        onClick={(e) => {
                          if (item.hasLink) {
                            setIsOpen(false);
                          } else {
                            handleScrollTo(e, item.id);
                          }
                        }}
                        className="flex text-black items-center gap-4 px-4 py-3 rounded-xl 
                        hover:bg-gray-100 transition-all duration-200"
                      >
                        <Icon size={20} />
                        <span className="text-lg font-medium">
                          {item.label}
                        </span>
                      </a>
                    );
                  })}
                </div>

                {/* SOCIAL + CONTACT */}
                <div className="mt-8 space-y-4 font-[Poppins]">

                  {/* CONTACT */}
                  <div className="text-sm text-black space-y-2">
                    <div className="flex items-center gap-3">
                      <Mail color='black' size={16} />
                      <span>sreechithvijayandop@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone size={16} />
                      <span>+91 9699139672</span>
                    </div>
                  </div>

                  {/* SOCIAL */}
                  <div className="flex gap-4 pt-2 text-black">
                    <a href="https://www.instagram.com/sreechith_vijayyan/" className="p-2 rounded-lg hover:bg-gray-100">
                      <Instagram size={20} />
                    </a>
                    <a href="#" className="p-2 rounded-lg hover:bg-gray-100">
                      <Linkedin size={20} />
                    </a>
                    <a href="#" className="p-2 rounded-lg hover:bg-gray-100">
                      <Facebook size={20} />
                    </a>
                    <a href="#" className="p-2 rounded-lg hover:bg-gray-100">
                      <Twitter size={20} />
                    </a>
                  </div>

                </div>
              </div>

              {/* FOOTER */}
              <div className="p-6 border-t font-[Poppins]">
                <Link
                  href="https://www.imdb.com/name/nm7760250/?ref_=fn_t_1"
                  target="_blank"
                  className="block w-full text-center bg-[#fccb06] text-black font-bold py-4 rounded-2xl hover:bg-[#e3b605] transition"
                >
                  IMDb
                </Link>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}