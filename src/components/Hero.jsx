import React from "react";
import { motion } from "framer-motion";

const textLines = [
  "With a rich 25-year history, Ultima Chemicals has proudly anchored itself in the heart of India, evolving into a trusted force in the realm of Specialty Chemicals.",
  "Our dedicated team has cultivated deep connections, serving as the vital bridge between discerning clients in the chemical industry and global pioneers.",
  "With a robust global network and a diverse product range, Ultima Chemicals has emerged as a dependable partner for a multitude of industries.",
];

const fadeInUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.8, ease: "easeOut" },
  },
});

const Hero = () => {
  return (
    <section className="w-full pt-16">
      {/* Hero Banner */}
      <div className="relative h-[270px] md:h-[55vh] lg:h-[60vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 filter blur-sm"
          style={{ backgroundImage: "url('/Hero.png')" }}
        />
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div className="relative z-20 flex justify-center items-end h-full">
          <a
            href="/catalogue.pdf"
            className="mb-6 bg-blue-900 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-full transition duration-300 shadow-lg"
          >
            Download Catalogue
          </a>
        </div>
      </div>

      {/* About Us Section */}
      <div className="px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 max-w-7xl mx-auto py-16">
        <motion.h2
          className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-12"
          {...fadeInUp(0.1)}
        >
          About Us
        </motion.h2>

        <div className="space-y-8 md:space-y-10 max-w-4xl mx-auto text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed tracking-wide text-justify">
          <motion.p {...fadeInUp(0.2 + 3 * 0.2)}>
            With a rich 25-year history, Ultima Chemicals has proudly anchored
            itself in the heart of India, evolving into a trusted force in the
            realm of Specialty Chemicals. Our dedicated team has cultivated deep
            connections, serving as the vital bridge between discerning clients
            in the chemical industry and global pioneers. With a robust global
            network and a diverse product range, Ultima Chemicals has emerged as
            a dependable partner for a multitude of industries.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
