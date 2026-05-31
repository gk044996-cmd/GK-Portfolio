import React from 'react';
import { motion } from 'framer-motion';
import { 
  SiReact, SiTailwindcss, 
  SiNodedotjs, SiExpress, SiMongodb, SiFirebase, 
  SiGit, SiGithub, SiJavascript
} from 'react-icons/si';
import { FaJava, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { FiDatabase, FiCode } from 'react-icons/fi';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", icon: <FaJava className="text-[#3A75B0]" />, level: "Intermediate", color: "rgba(58, 117, 176, 0.25)" },
      { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" />, level: "Advanced", color: "rgba(247, 223, 30, 0.25)" },
      { name: "SQL", icon: <FiDatabase className="text-[#00BCF2]" />, level: "Intermediate", color: "rgba(0, 188, 242, 0.25)" }
    ]
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "React.js", icon: <SiReact className="text-[#61DAFB]" />, level: "Advanced", color: "rgba(97, 218, 251, 0.25)" },
      { name: "HTML", icon: <FaHtml5 className="text-[#E34F26]" />, level: "Advanced", color: "rgba(227, 79, 38, 0.25)" },
      { name: "CSS", icon: <FaCss3Alt className="text-[#1572B6]" />, level: "Advanced", color: "rgba(21, 114, 182, 0.25)" },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" />, level: "Advanced", color: "rgba(6, 182, 212, 0.25)" }
    ]
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" />, level: "Advanced", color: "rgba(51, 153, 51, 0.25)" },
      { name: "Express.js", icon: <SiExpress className="text-[#FFFFFF]" />, level: "Advanced", color: "rgba(255, 255, 255, 0.15)" }
    ]
  },
  {
    title: "Database Systems",
    skills: [
      { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" />, level: "Advanced", color: "rgba(71, 162, 72, 0.25)" },
      { name: "Firebase", icon: <SiFirebase className="text-[#FFCA28]" />, level: "Intermediate", color: "rgba(255, 202, 40, 0.25)" }
    ]
  },
  {
    title: "Developer Tools",
    skills: [
      { name: "Git", icon: <SiGit className="text-[#F05032]" />, level: "Intermediate", color: "rgba(240, 80, 50, 0.25)" },
      { name: "GitHub", icon: <SiGithub className="text-[#FFFFFF]" />, level: "Advanced", color: "rgba(255, 255, 255, 0.15)" },
      { name: "VS Code", icon: <FiCode className="text-[#007ACC]" />, level: "Advanced", color: "rgba(0, 122, 204, 0.25)" }
    ]
  }
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#071421] grid-bg">
      <div className="absolute top-0 left-1/4 w-[350px] h-[350px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />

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
            My <span className="text-primary">Skills</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-20 h-[3px] bg-gradient-to-r from-primary to-secondary rounded-full"
          />
        </div>

        {/* Skill Category Layout */}
        <div className="space-y-12">
          {skillCategories.map((category, catIdx) => (
            <div key={catIdx} className="space-y-6">
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-xl sm:text-2xl font-bold text-white/90 border-l-4 border-primary pl-3"
              >
                {category.title}
              </motion.h3>

              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
              >
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    variants={cardVariants}
                    whileHover={{ 
                      y: -6, 
                      rotate: skillIdx % 2 === 0 ? 1 : -1,
                      scale: 1.03,
                      transition: { duration: 0.2, ease: "easeOut" }
                    }}
                    className="glow-card p-5 flex flex-col items-center justify-center space-y-3 cursor-default group relative overflow-hidden bg-cardBg/90 border border-white/5 hover:border-primary/25 transition-all duration-300"
                  >
                    {/* Hover tech glow sphere */}
                    <div 
                      className="absolute w-16 h-16 rounded-full opacity-0 group-hover:opacity-60 blur-xl transition-all duration-300 pointer-events-none -z-10" 
                      style={{ backgroundColor: skill.color }}
                    />
                    
                    <div className="text-4xl transition-transform duration-300 group-hover:scale-110">
                      {skill.icon}
                    </div>
                    
                    <span className="text-base font-semibold text-white tracking-wide text-center">
                      {skill.name}
                    </span>

                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/5 border border-white/5 text-gray-400 group-hover:text-primary group-hover:border-primary/20 transition-all duration-300">
                      {skill.level}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
