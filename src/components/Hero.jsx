import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    video: "/hero2.jpg",
    title: "NEXT-GEN PURITY",
    desc: "Empowering industries with specialty chemicals built on purity and performance. ",
    cta: "Catalogue",
  },
  {
    id: 2,
    video: "/sustain-hero.jpg",
    title: "SUSTAINABILITY ",
    desc: "Advancing industries with eco-conscious, high-performance chemical solutions.",
    cta: "Catalogue",
  },
  {
    id: 3,
    video: "/herobanner3.jpg",
    title: "INNOVATION",
    desc: "Innovating with purpose — for cleaner processes, smarter solutions, and future-ready industries.",
    cta: "Catalogue",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative lg:h-[90vh] h-[50vh] w-full overflow-hidden">
      {/* Background Video */}
      <AnimatePresence mode="wait">
        <motion.img
          key={slides[current].id}
          src={slides[current].video}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 lg:w-full mt-4 lg:mt-6 lg:h-full h-[50vh] object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        />
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 lg:left-[12rem] h-full flex items-center px-4 lg:px-15">
        <motion.div
          key={slides[current].id + "-text"}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl right-2 space-y-4 text-white"
        >
          <h1 className="text-2xl primary-font md:text-5xl primary-font lg:text-6xl capitalize font-bold leading-tight">
            {slides[current].title}
          </h1>
          <p className="text-md secondary-font lg:text-2xl secondary-font">
            {slides[current].desc}
          </p>

          <a
            href="#"
            className="inline-flex items-center text-md lg:text-xl secondary-font px-2 py-1 lg:px-2 lg:py-1 tertiary-bg text-white font-semibold rounded-full shadow-lg hover:bg-orange-600 transition"
          >
            {slides[current].cta} →
          </a>
        </motion.div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition ${
              current === index ? "tertiary-bg" : "bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
