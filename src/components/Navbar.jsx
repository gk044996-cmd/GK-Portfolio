import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiGithub } from 'react-icons/fi';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Prevent background scrolling when mobile menu drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle active section highlight based on viewport center intersection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      let currentSection = 'home';
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intercept nav clicks to close drawer and smooth scroll with offset
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const offset = 80; // height offset of floating navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="fixed top-4 left-0 w-full z-50 px-4 sm:px-6 pointer-events-none flex justify-center">
      <motion.div
        layout
        className={`w-full max-w-5xl pointer-events-auto rounded-2xl md:rounded-full transition-all duration-300 flex items-center justify-between px-6 py-2.5 border backdrop-blur-md relative ${
          scrolled 
            ? 'bg-[#0B2239]/80 border-primary/25 shadow-glow-primary shadow-[0_12px_40px_rgba(7,20,33,0.5)]' 
            : 'bg-[#0B2239]/30 border-white/5'
        }`}
      >
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleScrollTo(e, 'home')}
          className="flex items-center space-x-2 group cursor-pointer"
        >
          <span className="w-9 h-9 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-bgMain text-xl shadow-glow-primary transition-transform duration-300 group-hover:scale-105">
            G
          </span>
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-primary transition-colors duration-300">
            Ganesh <span className="text-primary">Kumar</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex items-center space-x-6">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href.substring(1))}
                  className={`text-sm font-medium transition-colors duration-300 relative py-1 cursor-pointer ${
                    activeSection === item.href.substring(1)
                      ? 'text-primary'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item.name}
                  {activeSection === item.href.substring(1) && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-primary shadow-glow-primary"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="https://github.com/gk044996-cmd"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 text-white hover:text-primary px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 shadow-premium"
          >
            <FiGithub className="text-base" />
            <span>GitHub</span>
          </a>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white hover:text-primary p-2 focus:outline-none transition-colors duration-300 cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
        </button>

        {/* Mobile Drawer Slide-out Menu */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 bg-bgMain/60 backdrop-blur-md z-40 md:hidden pointer-events-auto cursor-zoom-out"
              />
              
              {/* Side Panel Drawer */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 26, stiffness: 220 }}
                className="fixed top-0 right-0 h-screen w-full max-w-[300px] bg-[#0B2239] border-l border-white/10 z-50 p-6 flex flex-col justify-between shadow-2xl md:hidden pointer-events-auto"
              >
                <div className="space-y-8">
                  {/* Header inside drawer */}
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-white">Navigation</span>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="p-2 text-white hover:text-primary focus:outline-none cursor-pointer"
                      aria-label="Close menu"
                    >
                      <FiX className="text-2xl" />
                    </button>
                  </div>
                  
                  {/* Menu Items */}
                  <ul className="flex flex-col space-y-4">
                    {navItems.map((item) => (
                      <li key={item.name}>
                        <a
                          href={item.href}
                          onClick={(e) => handleScrollTo(e, item.href.substring(1))}
                          className={`block text-lg font-medium py-2 border-b border-white/5 transition-colors cursor-pointer ${
                            activeSection === item.href.substring(1)
                              ? 'text-primary'
                              : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Drawer Footer Link */}
                <a
                  href="https://github.com/gk044996-cmd"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center space-x-2 bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary/20 hover:to-secondary/20 border border-primary/30 text-primary py-3.5 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer"
                >
                  <FiGithub className="text-lg" />
                  <span>GitHub Profile</span>
                </a>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.div>
    </nav>
  );
}
