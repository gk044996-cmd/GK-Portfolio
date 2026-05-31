import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiGithub, FiCopy, FiCheck, FiMapPin, FiExternalLink, FiSend } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  
  // Contact Form states
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    // Simulate premium submit network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitSuccess(true);
    setFormState({ name: '', email: '', message: '' });
    // Reset success banner after 4 seconds
    setTimeout(() => setSubmitSuccess(false), 4000);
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
            className="w-20 h-[3px] bg-gradient-to-r from-primary to-secondary rounded-full animate-pulse"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Column 1: Contact Details / CTA */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left"
          >
            <div className="space-y-6">
              <h3 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
                Let's Build Something <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Amazing</span>
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                Whether you have an upcoming role, a project inquiry, or just want to connect, feel free to reach out. I'm always open to talking about new ideas, creative integrations, or opportunities to be part of your vision.
              </p>

              {/* Detail Items */}
              <div className="space-y-4 pt-4">
                {/* Email Item */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-cardBg border border-white/5 transition-all duration-300 hover:border-primary/20 hover:shadow-premium group">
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
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors relative cursor-pointer"
                    title="Copy Email"
                  >
                    {copiedEmail ? <FiCheck className="text-green-400" /> : <FiCopy />}
                    <AnimatePresence>
                      {copiedEmail && (
                        <motion.span 
                          initial={{ opacity: 0, y: 10, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.9 }}
                          className="absolute bottom-full right-0 mb-2 px-2 py-1 text-[10px] font-bold text-bgMain bg-primary rounded shadow-premium z-20"
                        >
                          Copied!
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                {/* Phone Item */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-cardBg border border-white/5 transition-all duration-300 hover:border-secondary/20 hover:shadow-premium group">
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
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors relative cursor-pointer"
                    title="Copy Phone"
                  >
                    {copiedPhone ? <FiCheck className="text-green-400" /> : <FiCopy />}
                    <AnimatePresence>
                      {copiedPhone && (
                        <motion.span 
                          initial={{ opacity: 0, y: 10, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.9 }}
                          className="absolute bottom-full right-0 mb-2 px-2 py-1 text-[10px] font-bold text-bgMain bg-secondary rounded shadow-premium z-20"
                        >
                          Copied!
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                {/* Location Item */}
                <div className="flex items-center p-4 rounded-xl bg-cardBg border border-white/5 transition-all duration-300 hover:border-white/10">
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

            {/* Quick Links Column Footer */}
            <div className="pt-6 border-t border-white/5 flex gap-4">
              <a
                href="https://github.com/gk044996-cmd"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 text-white hover:text-primary py-3 rounded-xl text-sm font-bold transition-all duration-300 shadow-premium cursor-pointer"
              >
                <FiGithub className="text-lg" />
                <span>GitHub Profile</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center space-x-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 hover:text-emerald-300 py-3 rounded-xl text-sm font-bold transition-all duration-300 shadow-premium cursor-pointer"
              >
                <FaWhatsapp className="text-lg" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Column 2: Premium Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="glow-card p-8 bg-[#0B2239] flex flex-col justify-between h-full relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
              
              <div className="space-y-6 relative z-10 text-left">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-extrabold text-white tracking-tight">
                    Send Message
                  </h3>
                  <span className="flex items-center space-x-1.5 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest text-primary uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    <span>Typically responds in 1 hour</span>
                  </span>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4 pt-2">
                  <div>
                    <label className="block text-xs uppercase font-extrabold tracking-widest text-gray-400 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleInputChange}
                      required
                      placeholder="John Doe"
                      className="w-full bg-[#071421]/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:shadow-glow-primary transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-extrabold tracking-widest text-gray-400 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleInputChange}
                      required
                      placeholder="johndoe@example.com"
                      className="w-full bg-[#071421]/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:shadow-glow-primary transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-extrabold tracking-widest text-gray-400 mb-1.5">Message</label>
                    <textarea
                      name="message"
                      value={formState.message}
                      onChange={handleInputChange}
                      required
                      rows="4"
                      placeholder="Tell me about your project..."
                      className="w-full bg-[#071421]/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:shadow-glow-primary transition-all duration-300 resize-none"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting || submitSuccess}
                    className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-primary to-secondary text-bgMain py-3.5 rounded-xl text-sm font-bold shadow-glow-primary transition-all duration-300 hover:scale-[1.01] cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 rounded-full border-2 border-bgMain/30 border-t-bgMain animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : submitSuccess ? (
                      <span>✓ Message Sent Successfully!</span>
                    ) : (
                      <>
                        <FiSend />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
