import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    image: "/hero1.mp4",
    title: "NEXT-GEN PURITY",
    desc: "Empowering industries with specialty chemicals built on purity and performance.",
  },
  {
    id: 2,
    image: "/hero2.mp4",
    title: "SUSTAINABILITY",
    desc: "Advancing industries with eco-conscious, high-performance chemical solutions.",
  },
  {
    id: 3,
    image: "/hero3.mp4",
    title: "INNOVATION",
    desc: "Innovating with purpose — for cleaner processes, smarter solutions, and future-ready industries.",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fadeInUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.8, ease: "easeOut" },
    },
    exit: { opacity: 0, y: -30, transition: { duration: 0.6 } },
  });

  return (
    <section className=" mt-6 primary-bg h-[80vh] white-text py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Image with animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slides[current].id}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.8 }}
          >
            <video
              src={slides[current].image}
              alt="Hero banner"
              className="rounded-xl shadow-lg"
            />
          </motion.div>
        </AnimatePresence>

        {/* Right Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slides[current].id + "-text"}
            {...fadeInUp(0.2)}
            className="space-y-6"
          >
            <span className="text-sm uppercase tracking-wide tertiary-text">
              Gourinex
            </span>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              {slides[current].title}
            </h1>
            <p className="text-lg white-text">{slides[current].desc}</p>

            {/* CTA Button */}
            <a
              href="#"
              className="inline-flex items-center px-6 py-3 accent-bg primary-text font-semibold rounded-full shadow-md hover:bg-lime-300 transition"
            >
              Know Us More →
            </a>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-8 space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition ${
              current === index ? "accent-bg" : "bg-gray-400"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
