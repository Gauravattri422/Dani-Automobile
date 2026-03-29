import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import FeaturedBikesSection from "./components/FeaturedBikesSection";
import ContactSection from "./components/ContactSection";
import QuerySection from "./components/QuerySection";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="w-full min-h-screen scroll-smooth bg-[#FCFBF4] text-black selection:bg-red-600 selection:text-white">
      <Navbar />

      <main className="w-full">
        <HeroSection />
        <AboutSection />
        <FeaturedBikesSection />
        <ContactSection />
        <FaqSection />
        <QuerySection />
      </main>

      <Footer />
    </div>
  );
}
