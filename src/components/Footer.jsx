import React from 'react';
import { FiGithub, FiMail, FiPhone } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-[#071421] py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Branding */}
        <div className="flex items-center space-x-2">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-bgMain text-lg shadow-glow-primary">
            G
          </span>
          <span className="text-base font-bold text-white">
            Ganesh <span className="text-primary">Kumar P</span>
          </span>
        </div>

        {/* Quick info */}
        <p className="text-gray-500 text-xs sm:text-sm text-center md:text-left">
          &copy; {currentYear} Ganesh Kumar P. All rights reserved. Built with Vite, React, and Tailwind CSS.
        </p>

        {/* Social Icons */}
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/gk044996-cmd"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            title="GitHub"
          >
            <FiGithub className="text-lg" />
          </a>
          
          <a
            href="mailto:gk044996@gmail.com"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            title="Email"
          >
            <FiMail className="text-lg" />
          </a>
          
          <a
            href="tel:9360813242"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            title="Phone"
          >
            <FiPhone className="text-lg" />
          </a>
        </div>

      </div>
    </footer>
  );
}
