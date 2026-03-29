import React from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section id="home" className="relative isolate overflow-hidden w-full bg-[#FCFBF4]">
      <img
        src="https://cdn.zeebiz.com/sites/default/files/2025/08/19/385414-hero.jpg?im=FitAndFill=(1200,900)"
        alt="Hero motorcycle on road"
        className="h-screen w-full object-cover object-center"
        fetchpriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="absolute inset-0 mx-auto flex max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl text-center text-white">
          <motion.p variants={itemVariants} className="mb-4 inline-flex rounded-full border-2 border-red-600 bg-red-600/20 px-4 py-2 text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
            Authorized Hero MotoCorp Dealer
          </motion.p>

          <motion.h1 variants={itemVariants} className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Authorized Hero MotoCorp Dealer in Faridabad
          </motion.h1>

          <motion.p variants={itemVariants} className="mt-4 text-lg text-gray-100 sm:mt-6 sm:text-xl">
            Sales &amp; Service Support
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6">
            <a
              href="tel:+919718907474"
              className="rounded-lg bg-red-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-red-600/40 transition hover:bg-red-700 hover:shadow-red-600/60"
            >
              Call Now
            </a>
            <a
              href="https://maps.google.com/?q=28.219362,77.446631"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border-2 border-white bg-transparent px-8 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-black"
            >
              Get Directions
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
