import React from "react";
import { motion } from "framer-motion";

export default function ContactSection() {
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="contact" className="w-full bg-[#FCFBF4] py-16 sm:py-20 lg:py-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div variants={itemVariants} className="rounded-2xl bg-white p-8 sm:p-10 shadow-lg">
            <h2 className="text-3xl font-black text-black sm:text-4xl">Contact Us</h2>
            <ul className="mt-8 space-y-6 text-base text-gray-700 sm:text-lg">
              <li>
                <span className="block font-bold text-red-600">Phone Number</span>
                <span className="mt-2 inline-block text-black">Call for details</span>
              </li>
              <li>
                <span className="block font-bold text-red-600">Address</span>
                <p className="mt-2 text-black">Mohna, Ballabgarh, Faridabad</p>
              </li>
              <li>
                <span className="block font-bold text-red-600">Working Hours</span>
                <p className="mt-2 text-black">9:00 AM to 5:00 PM</p>
              </li>
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:+919718907474"
                className="rounded-lg border-2 border-black bg-transparent px-6 py-3 text-sm font-bold text-black transition hover:bg-black hover:text-white sm:px-8 sm:py-4 sm:text-base"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/919718907474"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-black px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-gray-800 sm:px-8 sm:py-4 sm:text-base"
              >
                WhatsApp
              </a>
              <a
                href="https://maps.google.com/?q=28.219362,77.446631"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border-2 border-red-600 bg-transparent px-6 py-3 text-sm font-bold text-red-600 transition hover:bg-red-600 hover:text-white sm:px-8 sm:py-4 sm:text-base"
              >
                Open in Maps
              </a>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} id="location" className="overflow-hidden rounded-2xl shadow-lg">
            <iframe
              title="Dealer location map"
              src="https://www.google.com/maps?q=28.219362,77.446631&z=15&output=embed"
              className="h-full min-h-[400px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
