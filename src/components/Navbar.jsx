import React, { useState } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Bikes", href: "#bikes" },
  { label: "Contact", href: "#contact" },
  { label: "FAQ", href: "#faq" },
  { label: "Query", href: "#query" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const mobileMenuVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full bg-[#F2EFE3]/80 backdrop-blur-lg"
    >
      <nav className="mx-auto flex w-full max-w-full items-center justify-between px-4 py-4 sm:px-8 lg:px-12">
        <a href="#home" className="flex items-center gap-2">
          <img 
            src="https://download.logo.wine/logo/Hero_MotoCorp/Hero_MotoCorp-Logo.wine.png" 
            alt="Hero MotoCorp Logo" 
            className="h-16 w-auto sm:h-12"
          />
          <span className="hidden text-sm font-black tracking-wide text-black sm:inline lg:text-base">
            DANI AUTOMOBILES
          </span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-6 text-sm font-bold text-black sm:flex lg:gap-10 lg:text-base">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="transition hover:text-red-600">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="sm:hidden text-black focus:outline-none"
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          variants={mobileMenuVariants}
          initial="hidden"
          animate="visible"
          className="bg-[#F2EFE3]/80 backdrop-blur-lg px-4 py-4 sm:hidden"
        >
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block font-bold text-black transition hover:text-red-600"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
