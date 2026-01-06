"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaReact,
  FaPython,
  FaDatabase,
} from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiFramer } from "react-icons/si";
import { Navbar } from "@/components/Navbar";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <section className="flex flex-col items-center text-center space-y-16 py-32 px-4">
      {/* Theme toggle */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4 max-w-2xl"
      >
        <h1 className="text-5xl font-display text-foreground tracking-tight">
          Ian
        </h1>
        <p className="text-brand-green text-sm font-medium uppercase tracking-wide">
          Software Engineer &amp; Systems Architect
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          I build scalable software systems, intuitive developer platforms, and
          powerful backend APIs.
        </p>
        <Link
          href="/projects"
          className="inline-block mt-4 rounded-[var(--radius)] bg-brand-green px-6 py-3 text-white font-medium transition hover:bg-brand-dark"
        >
          View My Projects
        </Link>
      </motion.div>

      {/* Social Icons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex space-x-6 text-3xl"
      >
        {[
          { Icon: FaGithub, href: "https://github.com/IanOdanga" },
          { Icon: FaLinkedin, href: "https://linkedin.com/in/ian-luke-odanga/" },
          { Icon: FaEnvelope, href: "mailto:ianlukeodanga@gmail.com" },
        ].map(({ Icon, href }) => (
          <Link
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-300 hover:text-brand-green transition-colors duration-300"
          >
            <Icon />
          </Link>
        ))}
      </motion.div>

      {/* Key Skills */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="grid grid-cols-3 sm:grid-cols-6 gap-8 max-w-xl"
      >
        {[FaReact, SiNextdotjs, FaPython, SiTailwindcss, FaDatabase, SiFramer].map(
          (Icon, i) => (
            <motion.div
              key={i}
              className="group glass-card p-4 rounded-[var(--radius)] flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Icon className="text-4xl text-gray-700 dark:text-gray-200 group-hover:text-brand-green transition-colors" />
            </motion.div>
          )
        )}
      </motion.div>

      {/* Experience Highlights */}
      <section className="w-full max-w-4xl grid gap-6 sm:grid-cols-2">
        {[
          {
            title: "BSC Performance System",
            desc: "Full-stack scorecard system (Flask, PostgreSQL, React)",
          },
          {
            title: "E‑Recruitment Platform",
            desc: "Next.js & ShadCN UI dashboard with RBAC",
          },
          {
            title: "Tender Scanner AI",
            desc: "Flask API + NLP for Kenya procurement",
          },
          {
            title: "CI/CD & Architecture",
            desc: "Mermaid-driven pipelines & DB schemas",
          },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative rounded-[var(--radius)] border border-border bg-card/80 backdrop-blur-sm p-6 transition-all hover:border-brand-green/40"
          >
            <h3 className="text-lg font-semibold text-foreground group-hover:text-brand-green transition-colors">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {item.desc}
            </p>
            {/* subtle accent bar */}
            <span className="absolute left-0 top-6 h-8 w-1 rounded-full bg-brand-green/40 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </section>

      {/* Decorative Blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-brand-green opacity-6 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-accent opacity-4 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      </div>
    </section>
  );
}
