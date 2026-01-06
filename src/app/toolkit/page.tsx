"use client";

import { AnimatedPage } from '@/components/AnimatedPage';
import { motion, Variants } from 'framer-motion';

const cardVariants: Variants = {
  offscreen: { y: 50, opacity: 0 },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", bounce: 0.4, duration: 0.8 }
  }
};

export default function ToolkitPage() {
  return (
    <AnimatedPage>
      <div className="space-y-16">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <h1 className="text-4xl text-brand-green font-bold mb-4">Dev Toolkit & Workflows</h1>
          <p className="text-gray-600 dark:text-gray-300">
            My preferred tools, architectures, and workflows that power production-ready systems
          </p>
        </motion.div>

        {/* Toolkit Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* CI/CD Pipeline */}
          <motion.div
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.8 }}
            variants={cardVariants}
            whileHover={{ scale: 1.03 }}
            className="glass-card p-8 rounded-[var(--radius)] border border-primary/20 shadow-md transition-transform duration-200"
          >
            <h2 className="text-2xl font-bold text-brand-green mb-4">CI/CD Pipeline</h2>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
              <li>🔁 GitHub Actions & GitLab CI for automated builds and tests</li>
              <li>📦 Dockerized builds with version tagging and container deployment</li>
              <li>🌐 Auto-deploy Flask APIs, Next.js frontends, and worker services</li>
              <li>📄 Commit message & branch naming policy enforcement (feat/, fix/, chore/)</li>
              <li>📥 Secrets managed via GitHub/GitLab environment variables</li>
              <li>🧪 Lint + test stages on pull requests</li>
            </ul>
          </motion.div>

          {/* API Architecture */}
          <motion.div
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.8 }}
            variants={cardVariants}
            whileHover={{ scale: 1.03 }}
            className="glass-card p-8 rounded-[var(--radius)] border border-primary/20 shadow-md transition-transform duration-200"
          >
            <h2 className="text-2xl font-bold text-brand-green mb-4">API Architecture</h2>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
              <li>⚙️ Flask-based service structure with separation of concerns</li>
              <li>🧩 PostgreSQL + psycopg2 for raw performant queries</li>
              <li>🔒 JWT-based authentication & role-based access control</li>
              <li>📊 Well-structured models (e.g. <code>ScorecardKPITargetsV3Resource</code>)</li>
              <li>📤 Multipart/form-data handling for file upload (e.g., job applications)</li>
              <li>⏱ APScheduler for background tasks & periodic jobs</li>
            </ul>
          </motion.div>

          {/* Frontend & UX Workflow */}
          <motion.div
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.8 }}
            variants={cardVariants}
            whileHover={{ scale: 1.03 }}
            className="glass-card p-8 rounded-[var(--radius)] border border-primary/20 shadow-md transition-transform duration-200 lg:col-span-2"
          >
            <h2 className="text-2xl font-bold text-brand-green mb-4">Frontend & UX Toolkit</h2>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
              <li>⚛️ React + Next.js 15 for fast, SSR/CSR hybrid apps</li>
              <li>🎨 Tailwind CSS + ShadCN UI for clean component styling</li>
              <li>💫 Framer Motion for animation and UX microinteractions</li>
              <li>🔍 Zod for form validation, schema-safe input processing</li>
              <li>🧠 Local state via Zustand, global state via Redux (where needed)</li>
              <li>🧾 PDF/Word document uploads for resumes, evidence, and reports</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </AnimatedPage>
  );
}
