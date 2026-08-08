"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Code, Layout, Smartphone, Zap, Database, Globe, ExternalLink } from "lucide-react";

const skills = [
  { name: "HTML & CSS", desc: "Responsive & Modern Layouts", icon: Layout, color: "text-orange-400" },
  { name: "JavaScript", desc: "Interactive & Dynamic Logic", icon: Code, color: "text-yellow-400" },
  { name: "React & Next.js", desc: "Fast & Scalable Web Apps", icon: Globe, color: "text-cyan-400" },
  { name: "Tailwind CSS", desc: "Ultra-Fast Modern Styling", icon: Zap, color: "text-teal-400" },
  { name: "Mobile First", desc: "Optimized for all screens", icon: Smartphone, color: "text-purple-400" },
  { name: "State & Data", desc: "Clean & Efficient Architecture", icon: Database, color: "text-pink-400" },
];

const projects = [
  {
    title: "E-Commerce Web App",
    desc: "A sleek shopping platform with modern UI, smooth animations, and responsive cart management.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    link: "#",
    github: "#",
  },
  {
    title: "Developer Portfolio",
    desc: "Ultra-fast personal portfolio site with glassmorphism effects and dark mode aesthetic.",
    tags: ["React", "TypeScript", "Tailwind"],
    link: "#",
    github: "#",
  },
  {
    title: "Interactive Dashboard",
    desc: "Clean data visualization layout built for high performance and mobile-first experience.",
    tags: ["Next.js", "Shadcn UI", "Lucide Icons"],
    link: "#",
    github: "#",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center relative overflow-y-auto px-4 py-16">
      {/* Background Glow Effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      {/* --- HERO SECTION --- */}
      <section className="flex flex-col items-center justify-center min-h-[80vh] text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-800 bg-slate-900/50 backdrop-blur-md mb-8 text-sm text-slate-300"
        >
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span>YURI | Portfolio</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-7xl font-bold max-w-4xl tracking-tight leading-tight"
        >
          Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">YURI</span> Digital Experience
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 text-slate-400 max-w-xl text-lg"
        >
          Crafting high-performance, ultra-fast, and modern web applications with passion.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 flex flex-wrap gap-4 justify-center"
        >
          <a
            href="#projects"
            className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition shadow-lg shadow-purple-500/25"
          >
            View Projects <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#skills"
            className="flex items-center gap-2 border border-slate-800 bg-slate-900/60 hover:bg-slate-800/60 text-slate-200 px-6 py-3 rounded-xl font-medium transition"
          >
            <Code className="w-4 h-4" /> My Skills
          </a>
        </motion.div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section id="skills" className="w-full max-w-5xl mt-12 mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Technical <span className="text-purple-400">Skills</span></h2>
          <p className="text-slate-400 mt-2">Technologies and tools used by YURI to bring ideas to life.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                className="p-6 rounded-2xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-md hover:border-slate-700 transition group"
              >
                <div className={`p-3 rounded-xl bg-slate-800/50 w-fit mb-4 ${skill.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-400 transition">{skill.name}</h3>
                <p className="text-slate-400 text-sm">{skill.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="w-full max-w-5xl my-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Featured <span className="text-pink-500">Projects</span></h2>
          <p className="text-slate-400 mt-2">A showcase of work by YURI.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              className="p-6 rounded-2xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-md flex flex-col justify-between hover:border-purple-500/50 transition group"
            >
              <div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-pink-400 transition">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-4 leading-relaxed">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-md bg-purple-950/60 text-purple-300 border border-purple-800/40">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-800/60 text-sm font-medium">
                <a href={project.link} className="flex items-center gap-1.5 text-purple-400 hover:text-purple-300 transition">
                  Live Demo <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a href={project.github} className="flex items-center gap-1.5 text-slate-400 hover:text-white transition">
                  Code <Code className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
