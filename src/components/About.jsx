import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiOutlineAcademicCap, 
  HiOutlineCurrencyDollar, 
  HiOutlineSparkles,
  HiOutlineFolderOpen
} from 'react-icons/hi';
import { 
  MdOutlineFitnessCenter, 
  MdOutlineVideogameAsset, 
  MdOutlineWeb 
} from 'react-icons/md';
import { FiBriefcase, FiEye, FiAlertCircle } from 'react-icons/fi';

const whatIBuild = [
  {
    icon: <HiOutlineAcademicCap className="text-3xl text-primary" />,
    title: "Educational Platforms",
    description: "Creating comprehensive e-learning platforms and test portals with dynamic question delivery, leaderboard systems, and performance tracking.",
    shadow: "group-hover:shadow-glow-primary"
  },
  {
    icon: <HiOutlineCurrencyDollar className="text-3xl text-secondary" />,
    title: "Finance & Budget Apps",
    description: "Building responsive dashboards for expense monitoring, interactive charts for category breakdowns, and monthly budget logs.",
    shadow: "group-hover:shadow-glow-secondary"
  },
  {
    icon: <MdOutlineFitnessCenter className="text-3xl text-accent" />,
    title: "Fitness Applications",
    description: "Designing workout logging, progress calculation dashboards, and streak indicators for fitness enthusiasts.",
    shadow: "group-hover:shadow-glow-accent"
  },
  {
    icon: <MdOutlineVideogameAsset className="text-3xl text-purple-400" />,
    title: "Interactive Web Games",
    description: "Developing responsive frontend browser games using HTML5, CSS animations, and complex state management workflows.",
    shadow: "group-hover:shadow-purple-500/20"
  },
  {
    icon: <HiOutlineFolderOpen className="text-3xl text-rose-400" />,
    title: "Productivity Applications",
    description: "Creating task boards, schedule planners, and custom calendars designed to organize workflows and optimize daily productivity.",
    shadow: "group-hover:shadow-rose-500/20"
  },
  {
    icon: <HiOutlineSparkles className="text-3xl text-cyan-400" />,
    title: "Full Stack SaaS Products",
    description: "Engineering secure web platforms with authentication, subscription services, API endpoints, payment gateways, and databases.",
    shadow: "group-hover:shadow-glow-primary"
  },
  {
    icon: <MdOutlineWeb className="text-3xl text-emerald-400" />,
    title: "Modern Responsive Websites",
    description: "Developing highly optimized, responsive UI/UX websites optimized for all device sizes with modern animations and fast load times.",
    shadow: "group-hover:shadow-emerald-500/20"
  }
];

const milestones = [
  {
    title: "Education",
    subtitle: "Kalasalingam Academy of Research and Education",
    date: "2022 - 2026",
    description: "B.Tech in Information Technology. Groundwork in computer science fundamentals, databases, and network architectures. Active participant in coding challenges."
  },
  {
    title: "Learning Development",
    subtitle: "Self-Guided Product Engineering",
    date: "2024",
    description: "Mastered modular frontend design patterns, state machines with React.js, backend architecture using Node.js/Express, and MongoDB querying."
  },
  {
    title: "Professional Internship",
    subtitle: "Full Stack Intern at 19Hour Company",
    date: "2024 - 2025",
    description: "Designed RESTful API endpoints, modeled responsive databases, and integrated core database states with frontend layouts."
  },
  {
    title: "Building Products",
    subtitle: "Shipped Flagship Applications",
    date: "2025",
    description: "Developed and published 'GK NEET MOCK', a premium online exam simulator with authentication, leaderboards, and Razorpay checkout integrations."
  },
  {
    title: "Current Journey",
    subtitle: "Freelance & Full-Stack Solutions",
    date: "Present",
    description: "Creating premium user interfaces, SaaS portals, and scaling robust full-stack applications with an emphasis on visual excellence."
  }
];

export default function About() {
  const [showToast, setShowToast] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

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

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-bgMain">
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] rounded-full bg-secondary/5 blur-[90px] pointer-events-none" />
      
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
            About <span className="text-primary">Me</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-20 h-[3px] bg-gradient-to-r from-primary to-secondary rounded-full"
          />
        </div>

        {/* Introduction & Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Visual Storytelling Timeline Column */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: {
                transition: { staggerChildren: 0.12 }
              }
            }}
            className="lg:col-span-7 space-y-6 relative pl-6 border-l-2 border-white/5"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
              My Professional <span className="text-primary">Journey</span>
            </h3>
            
            <div className="space-y-8 relative">
              {milestones.map((milestone, idx) => (
                <motion.div
                  key={idx}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  transition={{ duration: 0.5 }}
                  className="relative space-y-1.5 group text-left"
                >
                  {/* Timeline bullet dot */}
                  <span className="absolute -left-[33px] top-1.5 w-4 h-4 rounded-full bg-cardBg border-2 border-primary group-hover:bg-primary transition-colors duration-300 shadow-glow-primary flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                  
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                      {milestone.title}
                    </h4>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary">
                      {milestone.date}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-secondary">
                    {milestone.subtitle}
                  </p>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                    {milestone.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            {/* Visual Glassmorphic Branding Element / Resume Box */}
            <div className="relative w-full max-w-[380px] min-h-[380px] rounded-2xl bg-cardBg border border-white/5 shadow-premium flex flex-col justify-between p-8 overflow-hidden group hover:border-primary/30 transition-all duration-300">
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/25 transition-colors duration-500" />
              
              <div className="flex justify-between items-start">
                <span className="text-5xl animate-bounce-slow">👨‍💻</span>
                <span className="text-xs uppercase font-extrabold tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20 shadow-glow-primary">
                  IT Engineer
                </span>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold text-white group-hover:text-primary transition-colors duration-300">Ganesh Kumar P</h4>
                  <p className="text-sm text-gray-400 font-medium">Full Stack Developer</p>
                </div>
                
                <div className="border-t border-white/5 pt-4 flex gap-4 text-sm text-gray-400">
                  <div>
                    <span className="block text-lg font-bold text-primary text-glow-primary">2026</span>
                    <span className="text-xs">Graduation</span>
                  </div>
                  <div className="border-l border-white/5 pl-4">
                    <span className="block text-lg font-bold text-secondary text-glow-secondary">8.54</span>
                    <span className="text-xs">CGPA Score</span>
                  </div>
                  <div className="border-l border-white/5 pl-4">
                    <span className="block text-lg font-bold text-accent text-glow-accent">Tamil Nadu</span>
                    <span className="text-xs">Location</span>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <a
                    href="/resume/ganesh_resume_Updated.pdf"
                    onClick={handleResumeClick}
                    className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-primary to-secondary text-bgMain hover:from-primary/90 hover:to-secondary/90 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 shadow-glow-primary transform group-hover:scale-[1.02] cursor-pointer"
                  >
                    <FiEye className="text-base" />
                    <span>{isChecking ? 'Checking...' : 'View Full Resume'}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* What I Build Subheading */}
        <div className="mb-10 text-center lg:text-left">
          <motion.h3 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-3xl font-bold text-white mb-2"
          >
            What I <span className="text-secondary">Build</span>
          </motion.h3>
          <p className="text-gray-400">An overview of the software categories I specialize in</p>
        </div>

        {/* What I Build Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whatIBuild.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group relative p-6 rounded-2xl bg-cardBg border border-white/5 transition-all duration-300 hover:border-white/10 hover:bg-cardBg/90 hover:-translate-y-1 shadow-premium overflow-hidden"
            >
              {/* Dynamic Glow background on card hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-white/[0.03] pointer-events-none" />
              
              <div className="flex flex-col space-y-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:bg-white/10 group-hover:border-white/15">
                  {item.icon}
                </div>
                
                <h4 className="text-lg font-bold text-white group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h4>
                
                <p className="text-sm text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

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
