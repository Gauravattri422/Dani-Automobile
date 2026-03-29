import React from "react";
import { motion } from "framer-motion";
import { financingFaq, serviceFaq } from "../data/siteData";

function FaqGroup({ title, items, delay }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
      className="rounded-2xl bg-white p-6 shadow-lg sm:p-8"
    >
      <motion.h3 variants={itemVariants} className="text-2xl font-black text-black sm:text-3xl">
        {title}
      </motion.h3>
      <motion.div variants={containerVariants} className="mt-6 space-y-4">
        {items.map((faq) => (
          <motion.details
            key={faq.question}
            variants={itemVariants}
            className="group rounded-xl border border-gray-200 p-5 transition hover:bg-red-50"
          >
            <summary className="cursor-pointer list-none font-semibold text-black transition group-hover:text-red-600">
              {faq.question}
            </summary>
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-3 text-sm leading-relaxed text-gray-600"
            >
              {faq.answer}
            </motion.p>
          </motion.details>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function FaqSection() {
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8 },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="faq" className="w-full bg-[#FCFBF4] py-16 sm:py-20 lg:py-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.div variants={titleVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2 className="text-3xl font-black text-black sm:text-4xl lg:text-5xl">FAQs: Finance & Service</h2>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <FaqGroup title="Financing" items={financingFaq} delay={0.1} />
          <FaqGroup title="Bike Service & Warranty" items={serviceFaq} delay={0.2} />
        </div>
      </motion.div>
    </section>
  );
}
