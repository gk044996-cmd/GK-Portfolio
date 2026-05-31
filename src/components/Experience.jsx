import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { HiOutlineBriefcase } from 'react-icons/hi';
import { FiCheckCircle } from 'react-icons/fi';

const experiences = [
  {
    role: "Full Stack Development Intern",
    company: "19Hour Company",
    duration: "1 Month",
    highlights: [
      "Full Stack Web Development: Collaborated on end-to-end feature implementations using modern frameworks.",
      "REST API Development: Assisted in design, testing, and implementation of RESTful JSON interfaces.",
      "Database Management: Modeled schemas and optimized queries to improve reliability and fetching speeds.",
      "Frontend Development: Engineered clean UI components matching pixel-perfect responsive specifications.",
      "Backend Integration: Integrated core database states and authentication flows with client-side views."
    ]
  }
];

export default function Experience() {
  const containerRef = useRef(null);
  
  // Track scroll position of the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Apply spring smoothing to avoid scroll jitter
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-bgMain grid-bg">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Professional <span className="text-primary">Experience</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-20 h-[3px] bg-gradient-to-r from-primary to-secondary rounded-full"
          />
        </div>

        {/* Experience Timeline Container */}
        <div ref={containerRef} className="relative pl-6 sm:pl-8 space-y-12">
          {/* Background trace line */}
          <div className="absolute left-[15px] sm:left-[17px] top-4 bottom-4 w-[2px] bg-white/5" />
          
          {/* Scroll progress active fill line */}
          <motion.div 
            style={{ scaleY, transformOrigin: 'top' }}
            className="absolute left-[15px] sm:left-[17px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-primary to-secondary shadow-glow-primary"
          />

          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative pl-6 sm:pl-8 text-left"
            >
              {/* Timeline Bullet Icon */}
              <span className="absolute -left-[23px] sm:-left-[25px] top-1 w-8 h-8 rounded-full bg-cardBg border border-primary/50 flex items-center justify-center text-primary shadow-glow-primary z-10 transition-colors duration-300 hover:border-primary">
                <HiOutlineBriefcase className="text-base" />
              </span>

              {/* Experience Info Card */}
              <div className="glow-card p-6 md:p-8 bg-[#0B2239] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="text-primary font-semibold text-sm sm:text-base">
                      {exp.company}
                    </p>
                  </div>
                  <span className="self-start sm:self-center text-xs uppercase font-extrabold tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                    {exp.duration}
                  </span>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <h4 className="text-sm uppercase font-bold tracking-widest text-gray-400 mb-3">Key Highlights</h4>
                  <ul className="space-y-3">
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start space-x-3 text-gray-300">
                        <FiCheckCircle className="text-primary mt-1 flex-shrink-0 text-base" />
                        <span className="text-sm sm:text-base leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
