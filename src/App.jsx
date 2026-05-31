import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Premium Overhaul global components
import AmbientBackground from './components/AmbientBackground';
import CustomCursor from './components/CustomCursor';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [loaderStep, setLoaderStep] = useState(0);

  useEffect(() => {
    // Multi-stage text animations for the loading screen (1.8 seconds total)
    const step1Timer = setTimeout(() => setLoaderStep(1), 500);
    const step2Timer = setTimeout(() => setLoaderStep(2), 1100);
    
    const finalTimer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(step1Timer);
      clearTimeout(step2Timer);
      clearTimeout(finalTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-primary via-secondary to-accent z-[100] transition-all duration-100 ease-out" 
        style={{ width: `${scrollProgress}%` }}
      />

      <AnimatePresence mode="wait">
        {loading ? (
          /* Premium Full-Screen Page Loader */
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] bg-[#071421] flex flex-col items-center justify-center overflow-hidden"
          >
            <div className="relative flex flex-col items-center select-none">
              <AnimatePresence mode="wait">
                {loaderStep === 0 && (
                  <motion.h1
                    key="step0"
                    initial={{ opacity: 0, scale: 0.8, filter: "blur(8px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.2, filter: "blur(10px)" }}
                    transition={{ duration: 0.4 }}
                    className="text-6xl font-extrabold tracking-widest text-primary text-glow-primary uppercase"
                  >
                    GK
                  </motion.h1>
                )}
                {loaderStep === 1 && (
                  <motion.h1
                    key="step1"
                    initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -15, filter: "blur(8px)" }}
                    transition={{ duration: 0.4 }}
                    className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white uppercase text-center"
                  >
                    Ganesh Kumar P
                  </motion.h1>
                )}
                {loaderStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.9, filter: "blur(12px)" }}
                    transition={{ duration: 0.4 }}
                    className="text-center"
                  >
                    <h2 className="text-xl font-bold tracking-widest text-white uppercase">
                      Ganesh Kumar P
                    </h2>
                    <p className="text-xs text-primary font-semibold uppercase tracking-widest mt-2 animate-pulse">
                      Full Stack Developer
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          /* Main Content Layout */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col min-h-screen w-full overflow-x-hidden bg-[#071421] relative"
          >
            <CustomCursor />
            <AmbientBackground />
            <Navbar />
            <main className="flex-grow">
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Education />
              <Achievements />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
