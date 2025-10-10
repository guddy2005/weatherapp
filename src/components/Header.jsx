"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FaHome, FaInfoCircle, FaEnvelope, FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
        setMobileMenuOpen(false); // Close menu on scroll
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  const headerClasses = `
    fixed z-50 transition-all duration-500 ease-in-out
    bg-white/10 backdrop-blur-xl shadow-lg 
    rounded-2xl
    border border-white/20
    
    inset-x-4
    lg:inset-x-auto lg:w-[70%] lg:left-1/2 lg:-translate-x-1/2

    ${isScrolled ? 'bottom-8' : 'top-4'}
  `;

  return (
    <>
      <header className={headerClasses}>
        <nav className="px-4 h-16 flex items-center justify-between">
          
          <div className={`w-full ${isScrolled ? 'hidden md:flex' : 'flex'} items-center justify-between`}>
            <Link href="/" onClick={closeMenu} className="flex-shrink-0">
              <img src="/logo.png" alt="Skybae Logo" style={{ height: '60px', width: 'auto' }} />
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-blue-900 hover:text-white transition-colors duration-300">
                Home
              </Link>
              <Link href="/about" className="text-blue-900 hover:text-white transition-colors duration-300">
                About
              </Link>
              <Link href="/contact" className="bg-white text-[#16476A] font-bold px-5 py-2.5 rounded-full hover:bg-orange-400 hover:text-white transition-all duration-300 shadow-md">
                Contact Me
              </Link>
            </div>
            
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2 focus:outline-none">
                {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
              </button>
            </div>
          </div>

          <div className={`w-full h-full ${isScrolled ? 'flex md:hidden' : 'hidden'} items-center justify-around text-gray-200`}>
            <Link href="/about" onClick={closeMenu} className="flex flex-col items-center space-y-1 hover:text-white transition-colors">
              <FaInfoCircle size={22} />
              <span className="text-xs font-medium">About</span>
            </Link>
            <Link href="/" onClick={closeMenu} className="flex flex-col items-center space-y-1 text-blue-400 hover:text-white transition-colors">
              <FaHome size={22} />
              <span className="text-xs font-medium">Home</span>
            </Link>
            <Link href="/contact" onClick={closeMenu} className="flex flex-col items-center space-y-1 hover:text-white transition-colors">
              <FaEnvelope size={22} />
              <span className="text-xs font-medium">Contact</span>
            </Link>
          </div>
        </nav>
      </header>
      
      {/* Centered Modal Menu Panel */}
      {isMobileMenuOpen && !isScrolled && (
        <div 
          onClick={closeMenu} 
          className="fixed inset-0 z-40 bg-white/10 backdrop-blur-sm flex items-center justify-center"
        >
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="w-11/12 max-w-xs bg-black/30 backdrop-blur-2xl shadow-2xl border border-white/20 rounded-2xl p-6"
          >
            <nav className="flex flex-col items-center space-y-5">
              <Link href="/" onClick={closeMenu} className="text-black hover:text-white text-lg font-medium transition-colors">
                Home
              </Link>
              <Link href="/about" onClick={closeMenu} className="text-black hover:text-white text-lg font-medium transition-colors">
                About
              </Link>
              <Link href="/contact" onClick={closeMenu} className="text-black hover:text-white text-lg font-medium transition-colors">
                Contact Me
              </Link>
            </nav>
          </div>
        </div>
      )}
      
      <div className="h-24" /> 
    </>
  );
};

export default Header;