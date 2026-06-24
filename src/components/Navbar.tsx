'use client';

import Link from 'next/link';
import { SITE_DATA } from '@/lib/data';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || mobileMenuOpen ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 relative">
          
          {/* 1. LEFT: LOGO */}
          <button onClick={scrollToTop} className="flex-shrink-0 font-bold text-2xl text-blue-600 hover:opacity-80 transition z-50">
            {SITE_DATA.navbar.namePart1}
            <span className={scrolled || mobileMenuOpen ? "text-gray-900" : "text-white"}>{SITE_DATA.navbar.namePart2}</span>
          </button>

          {/* 2. CENTER: NAVIGATION LINKS (Absolute Centered) */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 space-x-8">
            <button onClick={scrollToTop} className={`${scrolled ? 'text-gray-700' : 'text-gray-200'} hover:text-blue-500 transition font-medium`}>
              Home
            </button>
            {['Services', 'Projects', 'Contact'].map((item) => (
              <Link 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`${scrolled ? 'text-gray-700' : 'text-gray-200'} hover:text-blue-500 transition font-medium`}
              >
                {item}
              </Link>
            ))}
          </div>

          {/* 3. RIGHT: START PROJECT BUTTON & HAMBURGER */}
          <div className="flex items-center gap-4">
            {/* Desktop Button */}
            <Link 
              href="#contact" 
              className="hidden md:inline-block bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition shadow-lg shadow-blue-500/30"
            >
              Start Project
            </Link>

            {/* Mobile Hamburger Button */}
            <div className="md:hidden z-50">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-md ${scrolled || mobileMenuOpen ? 'text-gray-900' : 'text-white'}`}
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-0 left-0 w-full h-screen bg-white flex flex-col items-center justify-center space-y-8 z-40">
          <button 
            onClick={scrollToTop} 
            className="text-2xl font-bold text-gray-900 hover:text-blue-600"
          >
            Home
          </button>
          {['Services', 'Projects', 'Contact'].map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-bold text-gray-900 hover:text-blue-600"
            >
              {item}
            </Link>
          ))}
          <Link 
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-blue-600 text-white px-8 py-3 rounded-full text-xl font-medium hover:bg-blue-700 transition shadow-lg"
          >
            Start Project
          </Link>
        </div>
      )}
    </nav>
  );
}