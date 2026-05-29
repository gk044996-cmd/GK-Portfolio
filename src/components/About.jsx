import React from 'react';
import { motion } from 'framer-motion';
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
import { FiBriefcase } from 'react-icons/fi';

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

export default function About() {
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
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-white/95 leading-relaxed">
              I transform concepts into reliable, production-ready software.
            </h3>
            
            <p className="text-gray-400 leading-relaxed text-base sm:text-lg">
              I am <span className="text-white font-medium">Ganesh Kumar P</span>, a Full Stack Developer and B.Tech Information Technology graduate (2026) passionate about building modern web applications and solving real-world problems through technology.
            </p>
            
            <p className="text-gray-400 leading-relaxed text-base sm:text-lg">
              I have developed multiple live projects ranging from educational platforms and productivity tools to fitness applications and interactive web experiences. My strongest product, <span className="text-primary font-medium text-glow-primary">GK NEET Mock</span>, is a complete examination platform featuring authentication, admin management, question banks, premium subscriptions, payment integration, leaderboards, and performance tracking.
            </p>
            
            <p className="text-gray-400 leading-relaxed text-base sm:text-lg">
              I enjoy transforming ideas into scalable products with clean user interfaces, responsive design, and reliable functionality. I am continuously learning, improving, and building software that creates meaningful value for users while expanding my experience in full-stack development and product engineering.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            {/* Visual Glassmorphic Branding Element */}
            <div className="relative w-full max-w-[380px] aspect-square rounded-2xl bg-cardBg border border-white/5 shadow-premium flex flex-col justify-between p-8 overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-500" />
              
              <div className="flex justify-between items-start">
                <span className="text-5xl">👨‍💻</span>
                <span className="text-xs uppercase font-bold tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                  IT Engineer
                </span>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold text-white">Ganesh Kumar P</h4>
                  <p className="text-sm text-gray-400">Full Stack Developer</p>
                </div>
                <div className="border-t border-white/5 pt-4 flex gap-4 text-sm text-gray-400">
                  <div>
                    <span className="block text-xl font-bold text-primary">2026</span>
                    <span>Graduation</span>
                  </div>
                  <div className="border-l border-white/5 pl-4">
                    <span className="block text-xl font-bold text-secondary">8.54</span>
                    <span>CGPA Score</span>
                  </div>
                  <div className="border-l border-white/5 pl-4">
                    <span className="block text-xl font-bold text-accent">Tamil Nadu</span>
                    <span>Location</span>
                  </div>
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
    </section>
  );
}
