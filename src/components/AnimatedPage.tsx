"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { ThemeToggle } from "./ThemeToggle";

interface AnimatedPageProps {
  children: ReactNode;
  className?: string;
}

export function AnimatedPage({ children, className = "" }: AnimatedPageProps) {
  return (
    <section className={`relative flex flex-col items-center px-4 sm:px-6 lg:px-8 py-24 ${className}`}>
      {/* Fixed Theme Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* Navbar */}
      <div className="w-full z-40">
        <Navbar />
      </div>

      {/* Page Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-6xl mt-16 flex flex-col items-center text-center space-y-12"
      >
        {children}
      </motion.div>
    </section>
  );
}
