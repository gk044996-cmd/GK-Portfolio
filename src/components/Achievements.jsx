import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import confetti from 'canvas-confetti';
import { FiGrid, FiGlobe, FiCpu, FiBookmark } from 'react-icons/fi';

const statsData = [
  {
    icon: <FiGrid className="text-3xl text-primary" />,
    label: "Projects Built",
    target: 7,
    suffix: "+",
    isFloat: false,
    color: "from-primary/10 to-primary/5"
  },
  {
    icon: <FiGlobe className="text-3xl text-secondary" />,
    label: "Live Websites",
    target: 7,
    suffix: "+",
    isFloat: false,
    color: "from-secondary/10 to-secondary/5"
  },
  {
    icon: <FiCpu className="text-3xl text-accent" />,
    label: "Technologies Used",
    target: 10,
    suffix: "+",
    isFloat: false,
    color: "from-accent/10 to-accent/5"
  },
  {
    icon: <FiBookmark className="text-3xl text-purple-400" />,
    label: "B.Tech CGPA Score",
    target: 8.54,
    suffix: "",
    isFloat: true,
    color: "from-purple-500/10 to-purple-500/5"
  }
];

function AnimatedCounter({ target, suffix = "", isFloat = false, onComplete }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime = null;
    const duration = 1.8; // seconds

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      
      const currentValue = progress * target;
      
      if (isFloat) {
        setCount(parseFloat(currentValue.toFixed(2)));
      } else {
        setCount(Math.floor(currentValue));
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
        if (onComplete) onComplete();
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target, isFloat]);

  return (
    <span ref={ref} className="font-extrabold text-white text-glow-primary">
      {count}{suffix}
    </span>
  );
}

export default function Achievements() {
  const [completedCount, setCompletedCount] = useState(0);
  
  const triggerConfetti = () => {
    // Premium multi-angle burst confetti
    const duration = 1.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 25, spread: 360, ticks: 50, zIndex: 100 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // Confetti colors matching theme
      const colors = ['#22D3EE', '#3B82F6', '#F59E0B', '#FFFFFF'];
      
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors });
    }, 250);
  };

  const handleCounterComplete = () => {
    setCompletedCount(prev => {
      const next = prev + 1;
      if (next === statsData.length) {
        triggerConfetti();
      }
      return next;
    });
  };

  const handleCardClick = (label) => {
    // Single burst on click
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#22D3EE', '#3B82F6', '#F59E0B', '#FFFFFF']
    });
  };

  return (
    <section className="py-20 relative overflow-hidden bg-bgMain grid-bg">
      <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] rounded-full bg-accent/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Subtitle / Intro */}
        <div className="text-center mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
            Performance & Stats
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-4">
            Highlights in Numbers
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            Click any metric to celebrate the achievement!
          </p>
        </div>

        {/* Counters Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => handleCardClick(stat.label)}
              className="glow-card cursor-pointer p-6 flex flex-col items-center justify-center text-center bg-cardBg border border-white/5 group relative select-none"
            >
              {/* Card Hover Sparkle Layer */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-white/[0.04] pointer-events-none" />

              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-105 group-hover:bg-white/10 group-hover:border-primary/30">
                {stat.icon}
              </div>

              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  isFloat={stat.isFloat}
                  onComplete={handleCounterComplete}
                />
              </div>

              <span className="text-xs sm:text-sm font-semibold text-gray-400 group-hover:text-white transition-colors duration-300">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
