// components/ProjectCard.tsx
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";

interface ProjectCardProps {
  title: string;
  year: string;
  description: string;
  stack: string[];
  githubUrl: string;
  demoUrl?: string;
}

export const ProjectCard = ({
  title,
  year,
  description,
  stack,
  githubUrl,
  demoUrl,
}: ProjectCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="glass-card p-6 rounded-[var(--radius)] flex flex-col h-full justify-between shadow-md border border-primary/20 transition-transform duration-200"
    >
      <div className="space-y-3">
        {/* Title & Year */}
        <div>
          <h3 className="text-xl font-semibold text-brand-green">{title}</h3>
          <p className="text-sm text-muted-foreground">{year}</p>
        </div>

        {/* Description */}
        <p className="text-gray-700 dark:text-gray-300">{description}</p>

        {/* Stack Badges */}
        <div className="flex flex-wrap gap-2 mt-2">
          {stack.map((tech, i) => (
            <span
              key={i}
              className="bg-brand-green/10 text-brand-green px-2 py-1 rounded-full font-medium text-xs"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6 flex-wrap">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-2 bg-brand-green/10 text-brand-green rounded-lg text-sm font-medium hover:bg-brand-green/20 transition"
        >
          <FaGithub />
          GitHub
        </a>
        {demoUrl && (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 bg-brand-green/10 text-brand-green rounded-lg text-sm font-medium hover:bg-brand-green/20 transition"
          >
            <FaExternalLinkAlt />
            Demo
          </a>
        )}
      </div>
    </motion.div>
  );
};
