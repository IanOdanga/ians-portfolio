import Link from "next/link";
import { motion } from "framer-motion";

export function Navbar() {
  const navItems = [
    { name: 'Home', href: '/', type: 'page' },
    { name: 'Projects', href: '/projects', type: 'page' },
    { name: 'Toolkit', href: '/toolkit', type: 'page' },
    { name: 'About', href: '/about', type: 'page' },
    { name: 'Contact', href: '/contact', type: 'page' },
  ];

  return (
    <div className="relative max-w-4xl mx-auto mb-12 w-full">
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex justify-center gap-6 md:gap-8"
      >
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`hover:text-brand-green transition-colors duration-300 text-foreground text-sm md:text-base ${
              item.type === 'external' ? 'flex items-center gap-1' : ''
            }`}
            target={item.type === 'external' ? '_blank' : undefined}
            rel={item.type === 'external' ? 'noopener noreferrer' : undefined}
          >
            {item.name}
            {item.type === 'external' && (
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            )}
          </Link>
        ))}
      </motion.nav>
    </div>
  );
}
