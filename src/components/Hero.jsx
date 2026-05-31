import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { SiReact, SiNodedotjs, SiMongodb, SiJavascript } from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { FiArrowRight, FiEye, FiMail, FiAlertCircle, FiDownload } from 'react-icons/fi';
import Magnetic from './Magnetic';

const roles = [
  "Full Stack Developer",
  "React Developer",
  "SaaS Builder",
  "Problem Solver"
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const [showToast, setShowToast] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  // Parallax scroll effects for background floaters
  const { scrollY } = useScroll();
  const yParallax1 = useTransform(scrollY, [0, 500], [0, -70]);
  const yParallax2 = useTransform(scrollY, [0, 500], [0, 60]);
  const yParallax3 = useTransform(scrollY, [0, 500], [0, -40]);
  const yParallax4 = useTransform(scrollY, [0, 500], [0, 80]);
  const yParallax5 = useTransform(scrollY, [0, 500], [0, -50]);

  // Place actual resume PDF here:
  // public/resume/ganesh_resume_Updated.pdf
  const handleResumeClick = async (e) => {
    e.preventDefault();
    if (isChecking) return;

    setIsChecking(true);
    try {
      const resumeUrl = '/resume/ganesh_resume_Updated.pdf';
      const response = await fetch(resumeUrl, { method: 'HEAD' });
      
      if (response.ok) {
        // Double check content type to avoid false positives (e.g. index.html fallback on SPA hosts)
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('text/html')) {
          setShowToast(true);
        } else {
          window.open(resumeUrl, '_blank', 'noopener,noreferrer');
        }
      } else {
        setShowToast(true);
      }
    } catch (error) {
      console.error('Error checking resume:', error);
      setShowToast(true);
    } finally {
      setIsChecking(false);
    }
  };

  // Check and programmatically trigger file download
  const handleDownloadResume = async (e) => {
    e.preventDefault();
    if (isChecking) return;

    setIsChecking(true);
    try {
      const resumeUrl = '/resume/ganesh_resume_Updated.pdf';
      const response = await fetch(resumeUrl, { method: 'HEAD' });
      
      if (response.ok) {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('text/html')) {
          setShowToast(true);
        } else {
          // Trigger file download programmatically
          const link = document.createElement('a');
          link.href = resumeUrl;
          link.download = 'Ganesh_Kumar_Resume.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      } else {
        setShowToast(true);
      }
    } catch (error) {
      console.error('Error downloading resume:', error);
      setShowToast(true);
    } finally {
      setIsChecking(false);
    }
  };

  // Intercept section scrolling to apply standard offset
  const handleScrollToSection = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  useEffect(() => {
    let timer;
    const currentFullText = roles[currentRoleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText(prev => prev.slice(0, -1));
        setTypingSpeed(40);
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setDisplayText(prev => currentFullText.slice(0, prev.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);
    }

    if (!isDeleting && displayText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      setTypingSpeed(150);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex, typingSpeed]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden grid-bg">
      {/* Glow Effects Backdrop */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-primary/10 blur-[100px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-secondary/10 blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/3 right-10 w-[200px] h-[200px] rounded-full bg-accent/5 blur-[80px]" />

      {/* CSS Particles Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float-slower ${Math.random() * 10 + 6}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      {/* Floating Technology Icons with scroll parallax and slow floating animations */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block overflow-hidden">
        {/* React */}
        <motion.div style={{ y: yParallax1 }} className="absolute top-[25%] left-[12%]">
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
            className="text-5xl text-primary/30 bg-cardBg/20 p-4 rounded-2xl border border-white/5 shadow-premium backdrop-blur-sm"
          >
            <SiReact />
          </motion.div>
        </motion.div>
        
        {/* Node.js */}
        <motion.div style={{ y: yParallax2 }} className="absolute bottom-[28%] left-[15%]">
          <motion.div
            animate={{ y: [0, 14, 0], x: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
            className="text-5xl text-green-400/30 bg-cardBg/20 p-4 rounded-2xl border border-white/5 shadow-premium backdrop-blur-sm"
          >
            <SiNodedotjs />
          </motion.div>
        </motion.div>

        {/* MongoDB */}
        <motion.div style={{ y: yParallax3 }} className="absolute top-[20%] right-[15%]">
          <motion.div
            animate={{ y: [0, -15, 0], x: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
            className="text-5xl text-emerald-500/30 bg-cardBg/20 p-4 rounded-2xl border border-white/5 shadow-premium backdrop-blur-sm"
          >
            <SiMongodb />
          </motion.div>
        </motion.div>

        {/* JavaScript */}
        <motion.div style={{ y: yParallax4 }} className="absolute bottom-[25%] right-[18%]">
          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="text-5xl text-yellow-400/30 bg-cardBg/20 p-4 rounded-2xl border border-white/5 shadow-premium backdrop-blur-sm"
          >
            <SiJavascript />
          </motion.div>
        </motion.div>

        {/* Java */}
        <motion.div style={{ y: yParallax5 }} className="absolute top-[55%] right-[8%]">
          <motion.div
            animate={{ y: [0, -10, 0], x: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
            className="text-5xl text-red-400/30 bg-cardBg/20 p-4 rounded-2xl border border-white/5 shadow-premium backdrop-blur-sm"
          >
            <FaJava />
          </motion.div>
        </motion.div>
      </div>

      {/* Main Hero Content */}
      <div className="max-w-4xl mx-auto px-6 text-center z-10 relative">
        {/* Introductory Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 text-primary px-4 py-2 rounded-full text-sm font-semibold tracking-wide uppercase mb-6 shadow-glow-primary"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
          <span>Available for Roles & Freelance</span>
        </motion.div>

        {/* Large Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 text-white"
        >
          Hi, I'm <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Ganesh Kumar P</span>
        </motion.h1>

        {/* Typing Animated Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-12 sm:h-16 flex items-center justify-center mb-6"
        >
          <p className="text-xl sm:text-3xl md:text-4xl font-semibold text-gray-300">
            A <span className="text-primary text-glow-primary typing-cursor font-bold">{displayText}</span>
          </p>
        </motion.div>

        {/* Short Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-base sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Building modern web applications, SaaS products, and scalable digital experiences using React, Node.js, MongoDB, JavaScript, and Java.
        </motion.p>

        {/* CTA Buttons wrapped in Magnetic wrappers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 w-full max-w-2xl mx-auto"
        >
          <Magnetic strength={0.25}>
            <a
              href="#projects"
              onClick={(e) => handleScrollToSection(e, 'projects')}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/95 hover:to-secondary/95 text-bgMain px-6 py-3.5 rounded-xl text-sm font-bold shadow-glow-primary transition-all duration-300 transform hover:scale-[1.03] group cursor-pointer"
            >
              <span>View Projects</span>
              <FiArrowRight className="text-lg transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Magnetic>

          <Magnetic strength={0.25}>
            <a
              href="/resume/ganesh_resume_Updated.pdf"
              onClick={handleResumeClick}
              className="w-full flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 text-white hover:text-primary px-6 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer"
            >
              <FiEye className="text-lg" />
              <span>{isChecking ? 'Checking...' : 'View Resume'}</span>
            </a>
          </Magnetic>

          <Magnetic strength={0.25}>
            <button
              onClick={handleDownloadResume}
              className="w-full flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-secondary/50 text-white hover:text-secondary px-6 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer"
            >
              <FiDownload className="text-lg" />
              <span>{isChecking ? 'Checking...' : 'Download Resume'}</span>
            </button>
          </Magnetic>

          <Magnetic strength={0.25}>
            <a
              href="#contact"
              onClick={(e) => handleScrollToSection(e, 'contact')}
              className="w-full flex items-center justify-center space-x-2 bg-transparent hover:bg-white/5 text-gray-300 hover:text-white px-6 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer"
            >
              <FiMail className="text-lg" />
              <span>Contact Me</span>
            </a>
          </Magnetic>
        </motion.div>
      </div>

      {/* Decorative Wave Separator */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10 opacity-40">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] fill-[#071421]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,87.43,26.74,171,50,232.74,77.5,321.39,56.44Z" />
        </svg>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 bg-cardBg/90 border border-primary/20 text-white px-5 py-4 rounded-xl shadow-glow-primary backdrop-blur-md max-w-sm"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-xl flex-shrink-0">
              <FiAlertCircle />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white">Notice</p>
              <p className="text-xs text-gray-400">Resume will be uploaded soon.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
