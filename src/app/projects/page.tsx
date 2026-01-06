"use client";

import { AnimatedPage } from '@/components/AnimatedPage';
import { motion } from 'framer-motion';
import { ProjectCard } from '@/components/ProjectCard';

const projects = [
  {
    title: "BSC Performance System",
    year: "2025",
    description: "A comprehensive balance scorecard system for enterprise performance management with real-time analytics and reporting.",
    stack: ["Flask", "PostgreSQL", "React", "Redux"],
    githubUrl: "https://github.com",
  },
  {
    title: "Tender Scanner AI",
    year: "2025",
    description: "AI-powered procurement tool for Kenya-focused tender analysis, scanning, and opportunity matching.",
    stack: ["Flask API", "NLP", "Machine Learning", "React"],
    githubUrl: "https://github.com",
  },
  {
    title: "CX AI Agent (Pension Platform)",
    year: "2025",
    description: "AI-driven customer experience agent to handle pension-related tasks, queries, and automated support for clients.",
    stack: ["Python", "Flask API", "NLP", "React"],
    githubUrl: "https://github.com",
  },
  {
    title: "EDRMS (Enterprise Document & Records Management System)",
    year: "2026 (Ongoing)",
    description: "A modern EDRMS for government and corporate clients, providing secure document management, workflow automation, and access control.",
    stack: ["Next.js", "Flask API", "PostgreSQL", "Tailwind CSS", "ShadCN UI"],
    githubUrl: "https://github.com",
  },
];

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function ProjectsPage() {
  return (
    <AnimatedPage>
      <div className="container space-y-16">
        
        {/* Page Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h1 className="text-4xl font-bold text-brand-green mb-4">My Projects</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Explore my portfolio of innovative software solutions, from enterprise systems to AI tools.
          </p>
        </motion.div>
        
        {/* Project Grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ scale: 1.03 }}
              className="transition-transform duration-200"
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedPage>
  );
}
