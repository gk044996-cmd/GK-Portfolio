import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiGithub, FiCopy, FiCheck, FiMapPin, FiExternalLink } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('gk044996@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('9360813242');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  // WhatsApp prefilled link with Ganesh's phone number
  const whatsappUrl = "https://wa.me/919360813242?text=Hi%20Ganesh,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!";

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-bgMain grid-bg">
      {/* Background Glows */}
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Get In <span className="text-primary">Touch</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-20 h-[3px] bg-gradient-to-r from-primary to-secondary rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Contact Details Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Let's discuss your next project
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                Whether you have an upcoming role, a freelance inquiry, or just want to connect, feel free to reach out. I'm always open to talking about new projects, creative ideas, or opportunities to be part of your vision.
              </p>

              {/* Detail Items */}
              <div className="space-y-4 pt-4">
                {/* Email Item */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-cardBg border border-white/5 transition-colors hover:border-white/10 group">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-lg">
                      <FiMail />
                    </div>
                    <div>
                      <span className="block text-xs uppercase font-extrabold tracking-widest text-gray-400">Email Address</span>
                      <a href="mailto:gk044996@gmail.com" className="text-sm font-semibold text-white hover:text-primary transition-colors">
                        gk044996@gmail.com
                      </a>
                    </div>
                  </div>
                  <button 
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors relative"
                    title="Copy Email"
                  >
                    {copiedEmail ? <FiCheck className="text-green-400" /> : <FiCopy />}
                    {copiedEmail && (
                      <span className="absolute bottom-full right-0 mb-2 px-2 py-1 text-[10px] font-bold text-bgMain bg-primary rounded shadow-premium z-20">
                        Copied!
                      </span>
                    )}
                  </button>
                </div>

                {/* Phone Item */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-cardBg border border-white/5 transition-colors hover:border-white/10 group">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary text-lg">
                      <FiPhone />
                    </div>
                    <div>
                      <span className="block text-xs uppercase font-extrabold tracking-widest text-gray-400">Phone Number</span>
                      <a href="tel:9360813242" className="text-sm font-semibold text-white hover:text-secondary transition-colors">
                        9360813242
                      </a>
                    </div>
                  </div>
                  <button 
                    onClick={handleCopyPhone}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors relative"
                    title="Copy Phone"
                  >
                    {copiedPhone ? <FiCheck className="text-green-400" /> : <FiCopy />}
                    {copiedPhone && (
                      <span className="absolute bottom-full right-0 mb-2 px-2 py-1 text-[10px] font-bold text-bgMain bg-secondary rounded shadow-premium z-20">
                        Copied!
                      </span>
                    )}
                  </button>
                </div>

                {/* Location Item */}
                <div className="flex items-center p-4 rounded-xl bg-cardBg border border-white/5 transition-colors hover:border-white/10">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent text-lg">
                      <FiMapPin />
                    </div>
                    <div>
                      <span className="block text-xs uppercase font-extrabold tracking-widest text-gray-400">Location</span>
                      <span className="text-sm font-semibold text-white">
                        Tamil Nadu, India
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="pt-6 border-t border-white/5">
              <a
                href="https://github.com/gk044996-cmd"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 text-white hover:text-primary py-4 rounded-xl text-base font-bold transition-all duration-300 shadow-premium"
              >
                <FiGithub className="text-xl" />
                <span>Visit GitHub Profile</span>
              </a>
            </div>
          </motion.div>

          {/* Premium WhatsApp Card Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="glow-card p-8 bg-[#0B2239] flex flex-col justify-between h-full relative overflow-hidden group">
              {/* WhatsApp Green Theme Subtle Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#25D366]/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-[#25D366]/10 transition-colors duration-500" />
              
              <div className="space-y-8 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center text-[#25D366] text-4xl shadow-[0_0_20px_rgba(37,211,102,0.1)] group-hover:shadow-[0_0_30px_rgba(37,211,102,0.25)] transition-all duration-300 group-hover:scale-105">
                    <FaWhatsapp />
                  </div>
                  
                  {/* Status Indicator */}
                  <span className="flex items-center space-x-2 bg-[#25D366]/10 border border-[#25D366]/20 px-3 py-1 rounded-full text-xs font-bold text-[#25D366]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-ping" />
                    <span>Instant Response</span>
                  </span>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Connect via WhatsApp
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                    Skip the forms and email wait times! Click below to open a direct chat with me. A prefilled message will be loaded automatically to start our conversation.
                  </p>
                </div>

                {/* Mock Message Bubble */}
                <div className="p-4 rounded-2xl bg-bgMain/70 border border-white/5 text-sm text-gray-300 italic relative max-w-md">
                  <span className="absolute -top-2 left-6 border-8 border-transparent border-b-bgMain/70" />
                  "Hi Ganesh, I saw your portfolio and would like to connect!"
                </div>
              </div>

              <div className="pt-8 relative z-10">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-3 bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#25D366]/95 hover:to-[#128C7E]/95 text-white py-4 rounded-xl text-base font-bold shadow-[0_10px_25px_rgba(37,211,102,0.2)] hover:shadow-[0_12px_30px_rgba(37,211,102,0.35)] transition-all duration-300 transform hover:scale-[1.02] group"
                >
                  <FaWhatsapp className="text-2xl" />
                  <span>Start WhatsApp Chat</span>
                  <FiExternalLink className="text-lg transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
