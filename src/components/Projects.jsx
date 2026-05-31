import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub, FiX } from 'react-icons/fi';

const projectsData = [
  {
    id: 1,
    title: "GK NEET MOCK",
    tag: "Flagship Project",
    isHero: true,
    description: "Advanced NEET mock test platform featuring authentication, admin dashboard, bulk question management, premium subscriptions, Razorpay integration, leaderboard system, analytics, image-based questions, test engine, performance tracking, and mobile-first UI.",
    screenshotUrl: "https://gk-neetz.vercel.app",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Razorpay API"],
    liveUrl: "https://gk-neetz.vercel.app",
    githubUrl: "https://github.com/gk044996-cmd",
    category: "Full Stack",
    features: [
      { title: "Secure Authentication", desc: "Custom role-based credentials handling, state management, and user sessions." },
      { title: "Admin Management Dashboard", desc: "Comprehensive management panel for creating/modifying exam questions and tracking subscribers." },
      { title: "Razorpay Checkout Portal", desc: "Automated billing pipeline and secure payment triggers for premium upgrades." },
      { title: "Global Leaderboards", desc: "Real-time scores aggregation mapping ranks, total speed, and accuracy percentiles." },
      { title: "Performance Analytics Charts", desc: "Sleek visual reports displaying detailed analysis of answers, time-per-question, and weaknesses." },
      { title: "Question Management Tools", desc: "Supported features for bulk question uploads, text formatting, and image attachments." }
    ]
  },
  {
    id: 2,
    title: "GK Budget Tracker",
    tag: "Finance App",
    isHero: false,
    description: "Personal finance and expense tracking application for managing budgets and monitoring spending habits with interactive chart interfaces.",
    screenshotUrl: "https://gkbudget.netlify.app",
    tech: ["React.js", "Tailwind CSS", "Chart.js", "LocalStorage"],
    liveUrl: "https://gkbudget.netlify.app",
    githubUrl: "https://github.com/gk044996-cmd",
    category: "Frontend",
    features: [
      { title: "Expense Tracking", desc: "Log entries by category, amount, and timestamp dynamically." },
      { title: "Chart Breakdown", desc: "Visual category distributions powered by responsive Chart.js dashboards." },
      { title: "LocalStorage Persistence", desc: "Offline first application; instantly caches data locally without databases." }
    ]
  },
  {
    id: 3,
    title: "GK Fitness",
    tag: "Health App",
    isHero: false,
    description: "Fitness-focused web application designed to help users manage workouts, track progress, and improve healthy habits with responsive design.",
    screenshotUrl: "https://gk-fitness.vercel.app/",
    tech: ["React.js", "Tailwind CSS", "Framer Motion", "WebStorage API"],
    liveUrl: "https://gk-fitness.vercel.app/",
    githubUrl: "https://github.com/gk044996-cmd",
    category: "Frontend",
    features: [
      { title: "Workout Logging", desc: "Quickly track exercise routines, reps, sets, and target weights." },
      { title: "Streak Indicators", desc: "Maintain fitness habits with progress bars and daily streaks." },
      { title: "Responsive Layouts", desc: "Adaptive design structure optimized for seamless mobile tracking." }
    ]
  },
  {
    id: 4,
    title: "GK Learn",
    tag: "Education",
    isHero: false,
    description: "Educational learning platform designed to provide structured content, interactive quizzes, and improve student learning experiences.",
    screenshotUrl: "https://gklearn.netlify.app",
    tech: ["React.js", "Tailwind CSS", "Firebase", "Firestore"],
    liveUrl: "https://gklearn.netlify.app",
    githubUrl: "https://github.com/gk044996-cmd",
    category: "Full Stack",
    features: [
      { title: "Content Delivery", desc: "Structured educational modules supporting styled text content." },
      { title: "Interactive Quizzes", desc: "Real-time quiz engine with instant scoring assessments." },
      { title: "Firebase Integration", desc: "Sync user profiles and scores in real-time with Firestore databases." }
    ]
  },
  {
    id: 5,
    title: "GK Cricket",
    tag: "Sports Portal",
    isHero: false,
    description: "Cricket-focused web application providing interactive sports-related features, player tracking, and engaging user experiences.",
    screenshotUrl: "https://gkcricket.netlify.app",
    tech: ["React.js", "Tailwind CSS", "Cricket REST API"],
    liveUrl: "https://gkcricket.netlify.app",
    githubUrl: "https://github.com/gk044996-cmd",
    category: "Frontend",
    features: [
      { title: "Live Matches Scorecard", desc: "Real-time score updates pulled from sports REST API modules." },
      { title: "Player Statistics Profiles", desc: "Detailed profiles outlining player career metrics and rankings." },
      { title: "Interactive Card Dashboard", desc: "Clean responsive components customized for cricket sports fans." }
    ]
  },
  {
    id: 6,
    title: "GK Memory",
    tag: "Interactive Game",
    isHero: false,
    description: "Interactive card memory matchmaking game designed to improve memory skills through engaging gameplay mechanics and statistics tracking.",
    screenshotUrl: "https://gkmemory.netlify.app",
    tech: ["React.js", "CSS Transitions", "Game State Engine"],
    liveUrl: "https://gkmemory.netlify.app",
    githubUrl: "https://github.com/gk044996-cmd",
    category: "Games",
    features: [
      { title: "Matchmaking State Logic", desc: "Dynamic tile shuffler and card matching algorithm in React." },
      { title: "Progress Tracker stats", desc: "Keep track of active match clicks and quickest speed timings." },
      { title: "CSS Keyframe Flips", desc: "Smooth cards flipping animations and visual cues." }
    ]
  },
  {
    id: 7,
    title: "GK Games",
    tag: "Game Portal",
    isHero: false,
    description: "Collection of web-based games built using modern frontend technologies. Featuring high performance canvas rendering and smooth physics.",
    screenshotUrl: "https://gkgames.netlify.app",
    tech: ["React.js", "HTML5 Canvas", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://gkgames.netlify.app",
    githubUrl: "https://github.com/gk044996-cmd",
    category: "Games",
    features: [
      { title: "HTML5 Canvas Physics", desc: "High-performance collision tracking and smooth movement." },
      { title: "Central Game Hub", desc: "Centralized responsive interface containing multiple browser mini-games." },
      { title: "Transition Animations", desc: "Sleek layout reveals powered by Framer Motion." }
    ]
  }
];

// Helper Component for Dynamic Screenshot Loading with Sleek Spinner
function ProjectImage({ url, title, isHero = false }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  
  // Microlink screenshot URL builder
  const screenshotApiUrl = `https://api.microlink.io?url=${encodeURIComponent(url)}&screenshot=true&embed=screenshot.url`;

  return (
    <div className="relative w-full h-full bg-[#071421] flex items-center justify-center overflow-hidden">
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B2239]/90 z-10">
          <div className="w-8 h-8 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
          <span className="text-[10px] text-gray-500 font-bold uppercase mt-3 tracking-widest">
            Fetching Live Site...
          </span>
        </div>
      )}
      
      {!error ? (
        <img
          src={screenshotApiUrl}
          alt={`Real-time screenshot of ${title}`}
          onLoad={() => setLoading(false)}
          onError={() => {
            setLoading(false);
            setError(true);
          }}
          className={`w-full h-full object-cover transition-all duration-700 ${
            isHero ? 'max-h-[350px]' : ''
          } ${loading ? 'opacity-0 scale-95' : 'opacity-100 scale-100 group-hover/thumb:scale-[1.03]'}`}
        />
      ) : (
        /* Fallback if screenshot fails to load */
        <div className="w-full h-full bg-gradient-to-br from-bgMain via-[#0B2239] to-[#071421] flex flex-col items-center justify-center p-6 text-center">
          <span className="text-4xl mb-2 filter drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">💻</span>
          <span className="text-xs uppercase font-extrabold tracking-widest text-primary/70">{title}</span>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projectsData.filter(project => {
    if (filter === 'All') return true;
    return project.category === filter;
  });

  const categories = ['All', 'Full Stack', 'Frontend', 'Games'];

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-bgMain">
      {/* Background Glows */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-12 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Featured <span className="text-primary">Projects</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-20 h-[3px] bg-gradient-to-r from-primary to-secondary rounded-full mb-8"
          />

          {/* Project Filters */}
          <div className="flex items-center justify-center flex-wrap gap-3 max-w-md mx-auto">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-300 ${
                  filter === cat
                    ? 'bg-gradient-to-r from-primary to-secondary text-bgMain border-transparent shadow-glow-primary font-bold'
                    : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* HERO PROJECT (GK NEET MOCK) */}
        {(filter === 'All' || filter === 'Full Stack') && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <motion.div 
              layoutId={`project-card-${projectsData[0].id}`}
              onClick={() => setSelectedProject(projectsData[0])}
              className="glow-card cursor-pointer p-6 md:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0B2239] hover:border-primary/30 transition-all duration-300"
            >
              {/* Left Column: Info */}
              <div className="lg:col-span-6 space-y-6 text-left">
                <div className="flex items-center space-x-3">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20 animate-pulse">
                    {projectsData[0].tag}
                  </span>
                  <span className="text-xs uppercase font-semibold text-gray-400">
                    Live examination platform
                  </span>
                </div>
                
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight group-hover/thumb:text-primary">
                  {projectsData[0].title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed text-base sm:text-lg">
                  {projectsData[0].description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {projectsData[0].tech.map((t, idx) => (
                    <span key={idx} className="text-xs font-semibold px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-gray-300">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                  <a
                    href={projectsData[0].liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/95 hover:to-secondary/95 text-bgMain px-6 py-3.5 rounded-xl text-sm font-bold shadow-glow-primary transition-all duration-300 cursor-pointer"
                  >
                    <FiExternalLink className="text-base" />
                    <span>Launch Live Demo</span>
                  </a>
                  
                  <a
                    href={projectsData[0].githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 text-white hover:text-primary px-6 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer"
                  >
                    <FiGithub className="text-base" />
                    <span>View Source Code</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Screenshot */}
              <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/10 bg-bgMain group/screen shadow-2xl aspect-video w-full">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-0 group-hover/screen:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                <ProjectImage 
                  url={projectsData[0].screenshotUrl}
                  title={projectsData[0].title}
                  isHero={true}
                />
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* PROJECTS GRID */}
        <AnimatePresence mode="popLayout">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.filter(p => !p.isHero).map((project) => (
              <motion.div
                layoutId={`project-card-${project.id}`}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="glow-card flex flex-col h-full bg-[#0B2239] group/thumb cursor-pointer hover:border-primary/25 hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Card Header (Screenshot) */}
                <div className="relative aspect-video w-full overflow-hidden border-b border-white/5 bg-bgMain">
                  <div className="absolute inset-0 bg-gradient-to-tr from-secondary/10 to-transparent opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                  
                  <ProjectImage 
                    url={project.screenshotUrl} 
                    title={project.title}
                    isHero={false}
                  />
                  
                  {/* Floating Category Badge */}
                  <div className="absolute top-3 left-3 bg-bgMain/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-xs font-bold text-gray-300 z-20">
                    {project.category}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-grow justify-between space-y-6 text-left">
                  <div className="space-y-3">
                    <h4 className="text-xl font-bold text-white tracking-tight group-hover/thumb:text-primary transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-sm text-gray-400 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t, idx) => (
                        <span key={idx} className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/5 border border-white/5 text-gray-300">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex-grow flex items-center justify-center space-x-2 bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary/20 hover:to-secondary/20 border border-primary/30 text-primary py-2.5 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer"
                      >
                        <FiExternalLink />
                        <span>Live Demo</span>
                      </a>
                      
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-gray-300 hover:text-white transition-colors duration-300 cursor-pointer"
                        title="View Source Code"
                      >
                        <FiGithub className="text-base" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>

      {/* App Store Style Card Expansion Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-bgMain/80 backdrop-blur-xl">
            {/* Backdrop Close Click */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 cursor-zoom-out"
            />
            
            {/* Expanded Content Box */}
            <motion.div
              layoutId={`project-card-${selectedProject.id}`}
              className="relative w-full max-w-4xl bg-[#0B2239] border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row gap-6 p-6 max-h-[90vh] overflow-y-auto scrollbar-thin select-none"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-bgMain/60 border border-white/10 flex items-center justify-center text-white hover:text-primary transition-colors cursor-pointer"
              >
                <FiX className="text-xl" />
              </button>

              {/* Left Column: Visual Screenshot */}
              <div className="md:w-1/2 relative rounded-2xl overflow-hidden border border-white/5 bg-bgMain aspect-video md:aspect-auto md:min-h-[300px]">
                <ProjectImage 
                  url={selectedProject.screenshotUrl} 
                  title={selectedProject.title} 
                  isHero={false} 
                />
              </div>

              {/* Right Column: Details Info */}
              <div className="md:w-1/2 flex flex-col justify-between space-y-6 text-left">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-xs uppercase font-extrabold tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                      {selectedProject.tag}
                    </span>
                    <span className="text-xs uppercase font-semibold text-gray-400">
                      {selectedProject.category}
                    </span>
                  </div>

                  <h3 className="text-3xl font-extrabold text-white tracking-tight">
                    {selectedProject.title}
                  </h3>

                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                    {selectedProject.description}
                  </p>

                  {/* Highlights / Features List */}
                  {selectedProject.features && (
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs uppercase font-extrabold tracking-widest text-gray-400">Core Highlights</h4>
                      <div className="grid grid-cols-1 gap-2 max-h-[220px] overflow-y-auto pr-1">
                        {selectedProject.features.map((feature, fIdx) => (
                          <div key={fIdx} className="p-2.5 rounded-lg bg-bgMain/50 border border-white/5 space-y-1">
                            <span className="block text-xs font-bold text-primary">{feature.title}</span>
                            <span className="block text-xs text-gray-400 leading-relaxed">{feature.desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tech stack */}
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs uppercase font-extrabold tracking-widest text-gray-400">Built With</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t, idx) => (
                        <span key={idx} className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-gray-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-grow flex items-center justify-center space-x-2 bg-gradient-to-r from-primary to-secondary text-bgMain py-3 rounded-xl text-sm font-bold shadow-glow-primary transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                  >
                    <FiExternalLink />
                    <span>Launch Live Site</span>
                  </a>
                  
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 text-gray-300 hover:text-white transition-all duration-300 cursor-pointer"
                    title="View Source"
                  >
                    <FiGithub className="text-lg" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
