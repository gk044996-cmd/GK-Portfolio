import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineAcademicCap } from 'react-icons/hi';
import { FiCheck } from 'react-icons/fi';

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-bgMain">
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-secondary/5 blur-[90px] pointer-events-none" />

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
            Education
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-20 h-[3px] bg-gradient-to-r from-primary to-secondary rounded-full"
          />
        </div>

        {/* Education Item */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glow-card p-6 md:p-8 bg-[#0B2239] flex flex-col md:flex-row gap-6 items-center justify-between"
        >
          <div className="flex items-center space-x-5 text-center md:text-left flex-col md:flex-row">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-3xl mb-4 md:mb-0 shadow-glow-primary flex-shrink-0">
              <HiOutlineAcademicCap />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                B.Tech Information Technology
              </h3>
              <p className="text-gray-300 font-semibold text-sm sm:text-base">
                Kalasalingam Academy of Research and Education
              </p>
              <p className="text-gray-400 text-xs sm:text-sm mt-1">
                Tamil Nadu, India
              </p>
            </div>
          </div>

          <div className="flex flex-row md:flex-col items-center md:items-end gap-6 md:gap-2 mt-4 md:mt-0 w-full md:w-auto border-t md:border-t-0 border-white/5 pt-4 md:pt-0 justify-around md:justify-start">
            <div className="text-center md:text-right">
              <span className="block text-xs uppercase font-extrabold tracking-widest text-gray-400">Graduation Year</span>
              <span className="text-lg font-bold text-accent">2026</span>
            </div>
            
            <div className="h-8 w-[1px] bg-white/5 md:hidden" />

            <div className="text-center md:text-right">
              <span className="block text-xs uppercase font-extrabold tracking-widest text-gray-400">Cumulative GPA</span>
              <span className="text-lg font-bold text-primary text-glow-primary">8.54 / 10</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
