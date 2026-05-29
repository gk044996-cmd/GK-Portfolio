import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SiReact, SiNodedotjs, SiMongodb, SiJavascript } from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { FiArrowRight, FiEye, FiMail } from 'react-icons/fi';
import resumePdf from '../assets/resume.pdf';

const roles = [
  "Full Stack Developer",
  "React Developer",
  "Node.js Developer",
  "Web Application Developer",
  "Problem Solver"
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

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

      {/* Floating Technology Icons */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block overflow-hidden">
        {/* React */}
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 360, 360] }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="absolute top-[25%] left-[12%] text-5xl text-primary/40 bg-cardBg/30 p-4 rounded-2xl border border-white/5 shadow-premium backdrop-blur-sm"
        >
          <SiReact />
        </motion.div>
        
        {/* Node.js */}
        <motion.div
          animate={{ y: [0, 18, 0], x: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute bottom-[28%] left-[15%] text-5xl text-green-400/40 bg-cardBg/30 p-4 rounded-2xl border border-white/5 shadow-premium backdrop-blur-sm"
        >
          <SiNodedotjs />
        </motion.div>

        {/* MongoDB */}
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
          className="absolute top-[20%] right-[15%] text-5xl text-emerald-500/40 bg-cardBg/30 p-4 rounded-2xl border border-white/5 shadow-premium backdrop-blur-sm"
        >
          <SiMongodb />
        </motion.div>

        {/* JavaScript */}
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="absolute bottom-[25%] right-[18%] text-5xl text-yellow-400/40 bg-cardBg/30 p-4 rounded-2xl border border-white/5 shadow-premium backdrop-blur-sm"
        >
          <SiJavascript />
        </motion.div>

        {/* Java */}
        <motion.div
          animate={{ y: [0, -12, 0], x: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute top-[55%] right-[8%] text-5xl text-red-400/40 bg-cardBg/30 p-4 rounded-2xl border border-white/5 shadow-premium backdrop-blur-sm"
        >
          <FaJava />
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

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/95 hover:to-secondary/95 text-bgMain px-8 py-4 rounded-xl text-base font-bold shadow-glow-primary transition-all duration-300 transform hover:scale-[1.03] group"
          >
            <span>View Projects</span>
            <FiArrowRight className="text-lg transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <a
            href={resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 text-white hover:text-primary px-8 py-4 rounded-xl text-base font-bold transition-all duration-300"
          >
            <FiEye className="text-lg" />
            <span>View Resume</span>
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-transparent hover:bg-white/5 text-gray-300 hover:text-white px-8 py-4 rounded-xl text-base font-semibold transition-all duration-300"
          >
            <FiMail className="text-lg" />
            <span>Contact Me</span>
          </a>
        </motion.div>
      </div>

      {/* Decorative Wave Separator */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10 opacity-40">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] fill-[#071421]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,87.43,26.74,171,50,232.74,77.5,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
}
