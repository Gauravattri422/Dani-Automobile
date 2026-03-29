import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="border-t-2 border-red-200 bg-black"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-center text-sm text-gray-300 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="font-bold text-white">DANI AUTOMOBILES</p>
        <p>
          © 2018{year > 2018 ? ` - ${year}` : ""} Dani Automobiles. All rights reserved.
        </p>
      </div>
    </motion.footer>
  );
}
