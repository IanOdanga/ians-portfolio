"use client";

import { AnimatedPage } from '@/components/AnimatedPage';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i }
  })
};

export default function ContactPage() {
  return (
    <AnimatedPage>
      <div className="container space-y-20">
        
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          custom={1}
          className="text-center max-w-2xl mx-auto space-y-2"
        >
          <h1 className="text-4xl font-bold text-foreground">Get In Touch</h1>
          <p className="text-muted-foreground">
            Have a project in mind or want to collaborate? Reach out!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Contact Information & Socials */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            custom={2}
            className="space-y-12"
          >
            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-brand-green">Contact Information</h2>
              <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                <li>
                  <strong>Email:</strong> ianlukeodanga@gmail.com
                </li>
                <li>
                  <strong>Phone:</strong> +254 789 647834
                </li>
                <li>
                  <strong>Location:</strong> Nairobi, Kenya
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-brand-green">Social Media</h2>
              <div className="flex gap-6 text-2xl">
                {[
                  { Icon: FaGithub, href: "https://github.com/IanOdanga", label: "GitHub" },
                  { Icon: FaLinkedin, href: "https://linkedin.com/in/ian-luke-odanga/", label: "LinkedIn" },
                  { Icon: FaEnvelope, href: "mailto:ianlukeodanga@gmail.com", label: "Email" },
                ].map(({ Icon, href, label }) => (
                  <motion.a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center text-gray-600 dark:text-gray-300 hover:text-brand-green transition-colors"
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={label}
                  >
                    <Icon />
                    <span className="text-xs mt-1 font-medium text-gray-500 dark:text-gray-400">{label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            custom={6}
            className="bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/5 rounded-2xl p-8 border border-primary/10 shadow-md"
          >
            <h2 className="text-2xl font-bold text-brand-green mb-6">Send Me a Message</h2>
            <form className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="block font-medium text-gray-700 dark:text-gray-200">Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-card focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="block font-medium text-gray-700 dark:text-gray-200">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-card focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block font-medium text-gray-700 dark:text-gray-200">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-card focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition"
                ></textarea>
              </div>

              <motion.button
                type="submit"
                className="w-full px-6 py-3 bg-brand-green text-white font-medium rounded-lg hover:bg-primary/90 transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </AnimatedPage>
  );
}
