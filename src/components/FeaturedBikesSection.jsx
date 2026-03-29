import React from "react";
import { motion } from "framer-motion";
import { featuredBikes } from "../data/siteData";

function BikeCard({ bike, index }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: index * 0.15, ease: "easeOut" },
    },
    hover: {
      y: -10,
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      viewport={{ once: true, amount: 0.2 }}
      className="w-full max-w-[280px] overflow-hidden rounded-2xl bg-white shadow-md transition"
    >
      <div className="relative h-44 w-full overflow-hidden bg-gray-100 sm:h-52">
        <img
          src={bike.image}
          alt={bike.name}
          className="h-full w-full object-cover object-center"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-4 sm:p-6">
        <h3 className="text-lg font-bold text-black sm:text-xl">{bike.name}</h3>
        <div className="mt-4 space-y-2">
          <p className="text-sm text-gray-700 sm:text-base">
            <span className="font-semibold text-red-600">Mileage:</span> {bike.mileage}
          </p>
          <p className="text-sm text-gray-700 sm:text-base">
            <span className="font-semibold text-red-600">Engine:</span> {bike.engine}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export default function FeaturedBikesSection() {
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8 },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="bikes" className="w-full bg-[#FCFBF4] py-16 sm:py-20 lg:py-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.div variants={titleVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2 className="text-3xl font-black text-black sm:text-4xl lg:text-5xl">
            Featured Hero Bikes
          </h2>
          <p className="mt-3 text-base text-gray-600 sm:text-lg">
            Popular models
          </p>
        </motion.div>

        <div className="mt-12 grid justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {featuredBikes.map((bike, index) => (
            <BikeCard key={bike.name} bike={bike} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
