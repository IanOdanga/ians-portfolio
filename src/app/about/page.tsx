"use client";

import { AnimatedPage } from "@/components/AnimatedPage";
import { easeInOut, motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import Image from "next/image";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const pulseVariants = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.02, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: easeInOut
    }
  }
};

export default function AboutPage() {
  return (
    <AnimatedPage>
      <div className="container space-y-20">
        
        {/* Header */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.1 }}
          className="text-center max-w-2xl mx-auto space-y-2"
        >
          <h1 className="text-4xl font-bold text-foreground">About Me</h1>
          <p className="text-muted-foreground">Get to know the engineer behind the code</p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          
          {/* Text Section */}
          <motion.div 
            className="md:col-span-2 space-y-6"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-brand-green">Ian - Software Engineer & Systems Architect</h2>
            <p className="text-gray-700 dark:text-gray-300">
              I&apos;m a Nairobi-based software engineer and systems architect with over 4 years of hands-on experience building scalable, secure, and innovative digital solutions. I specialize in full-stack development using modern technologies such as C#, Python, Flask, React, and Next.js.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              My expertise spans enterprise systems, government-facing platforms, and AI-driven tools. I&apos;ve led development on mission-critical applications like Balanced Scorecard systems, e-recruitment portals, AI tender scanning solutions, and cross-platform integrations with tools like Business Central.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              Beyond coding, I&apos;m deeply involved in R&D strategy at LITES, where I help align product development with long-term organizational goals. I also lead engineering best practices, CI/CD modernization, and talent mentorship through structured attaché assignments.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              I&apos;m passionate about clean architecture, elegant UIs, and delivering solutions that blend performance, usability, and purpose. Whether it&apos;s a production-grade backend or a delightful frontend experience, I focus on quality—not mid.
            </p>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center"
          >
            <div className="rounded-full overflow-hidden w-64 h-64 shadow-lg border border-gray-200 dark:border-gray-700">
              <Image 
                src="/Ian.png"
                alt="Ian"
                width={256}
                height={256}
                className="object-cover w-full h-full"
              />
            </div>
          </motion.div>
        </div>

        {/* CV Download */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.35 }}
          className="text-center mt-12"
        >
          <motion.div
            variants={pulseVariants}
            initial="initial"
            animate="animate"
            className="inline-block"
          >
            <button
              onClick={() => {
                const button = document.querySelector('#cv-button');
                if (button) {
                  button.classList.add('downloading');
                  setTimeout(() => {
                    window.open('/Ian_Odanga_Resume.pdf', '_blank');
                    button.classList.remove('downloading');
                  }, 3000);
                }
              }}
              id="cv-button"
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl border border-primary/20 bg-primary/10 text-primary font-semibold backdrop-blur-sm hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30 transition-all duration-300"
            >
              <FileText className="w-5 h-5 transition-opacity group-[.downloading]:opacity-0" />
              <span className="transition-opacity group-[.downloading]:opacity-0">Download My CV</span>
              <span className="absolute left-1/2 -translate-x-1/2 opacity-0 group-[.downloading]:opacity-100 flex items-center gap-2 transition-opacity">
                Preparing...
                <motion.span
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Download className="w-5 h-5" />
                </motion.span>
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* Technical Expertise */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/5 rounded-2xl p-8 border border-primary/10 shadow-md"
        >
          <h3 className="text-2xl font-bold text-brand-green mb-4">Technical Expertise</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
            <li><strong>Languages:</strong> Python, C#, JavaScript/TypeScript, SQL</li>
            <li><strong>Frameworks:</strong> Flask, .NET Core, Next.js, React, Django</li>
            <li><strong>Databases:</strong> PostgreSQL, MongoDB, MSSQL</li>
            <li><strong>DevOps:</strong> Docker, CI/CD (GitHub Actions, GitLab CI), Gunicorn</li>
            <li><strong>Cloud & Tools:</strong> Azure, Supabase, Redis, APScheduler</li>
            <li><strong>UI/UX:</strong> Tailwind CSS, ShadCN UI, Framer Motion</li>
            <li><strong>AI/ML:</strong> NLP, data preprocessing, model training (on Apple M1)</li>
          </ul>
        </motion.div>

        {/* Hobbies / Interests */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/5 rounded-2xl p-8 border border-primary/10 shadow-md"
        >
          <h3 className="text-2xl font-bold text-brand-green mb-4">Beyond the Screen</h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            When I&apos;m not immersed in engineering elegant code, I enjoy exploring a wide range of creative and recreational pursuits.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
            <li>📚 Tech exploration & AI research (local innovation focus)</li>
            <li>🍸 Cocktail crafting under my brand <strong>Tipsy Tribe</strong></li>
            <li>🌍 Organizing events with <strong>Rotaract Nairobi Magharibi</strong></li>
            <li>🎶 Curating music vibes (soul, amapiano, afro-house)</li>
          </ul>
        </motion.div>

      </div>
    </AnimatedPage>
  );
}
