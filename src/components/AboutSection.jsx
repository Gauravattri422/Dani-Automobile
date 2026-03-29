import React from "react";
import { motion } from "framer-motion";

const highlights = [
  "Authorized Hero MotoCorp Dealer",
  "Genuine Hero Spare Parts",
  "Experienced Sales & Service Staff",
];

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="about" className="w-full bg-[#FCFBF4] py-16 sm:py-20 lg:py-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="rounded-2xl bg-white p-8 sm:p-12 shadow-lg">
          <h2 className="text-3xl font-black text-black sm:text-4xl">About Our Dealership</h2>
          <motion.p variants={itemVariants} className="mt-6 max-w-3xl text-base leading-relaxed text-gray-700 sm:text-lg">
            We are a local authorized Hero MotoCorp dealership committed to a smooth buying and ownership
            experience. From new bike delivery to routine maintenance, our team focuses on transparent support,
            timely service, and customer-first guidance.
          </motion.p>

          <motion.div variants={containerVariants} className="mt-8 grid gap-4 sm:grid-cols-3">
            {highlights.map((item) => (
              <motion.div
                key={item}
                variants={itemVariants}
                className="rounded-xl bg-red-600 px-6 py-4 text-sm font-bold text-white shadow-md transition hover:shadow-lg sm:text-base"
              >
                {item}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
