import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const projectsData = [
  {
    id: 1,
    title: "GK NEET MOCK",
    tag: "Featured Project",
    isHero: true,
    description: "Advanced NEET mock test platform featuring authentication, admin dashboard, bulk question management, premium subscriptions, Razorpay integration, leaderboard system, analytics, image-based questions, test engine, performance tracking, and mobile-first UI.",
    screenshotUrl: "https://gk-neetz.vercel.app",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Razorpay API"],
    liveUrl: "https://gk-neetz.vercel.app",
    githubUrl: "https://github.com/gk044996-cmd",
    category: "Full Stack"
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
    category: "Frontend"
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
    category: "Frontend"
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
    category: "Full Stack"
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
    category: "Frontend"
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
    category: "Games"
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
    category: "Games"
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
            <div className="glow-card p-6 md:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0B2239]">
              {/* Left Column: Info */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center space-x-3">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                    {projectsData[0].tag}
                  </span>
                  <span className="text-xs uppercase font-semibold text-gray-400">
                    Live examination platform
                  </span>
                </div>
                
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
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
                    className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/95 hover:to-secondary/95 text-bgMain px-6 py-3.5 rounded-xl text-sm font-bold shadow-glow-primary transition-all duration-300"
                  >
                    <FiExternalLink className="text-base" />
                    <span>Launch Live Demo</span>
                  </a>
                  
                  <a
                    href={projectsData[0].githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 text-white hover:text-primary px-6 py-3.5 rounded-xl text-sm font-bold transition-all duration-300"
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
            </div>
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
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glow-card flex flex-col h-full bg-[#0B2239] group/thumb"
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
                <div className="p-6 flex flex-col flex-grow justify-between space-y-6">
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
                        className="flex-grow flex items-center justify-center space-x-2 bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary/20 hover:to-secondary/20 border border-primary/30 text-primary py-2.5 rounded-lg text-xs font-bold transition-all duration-300"
                      >
                        <FiExternalLink />
                        <span>Live Demo</span>
                      </a>
                      
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-gray-300 hover:text-white transition-colors duration-300"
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
    </section>
  );
}
