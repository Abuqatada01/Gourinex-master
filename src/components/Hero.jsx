import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    video: "/hero2.jpg",
    title: "NEXT-GEN PURITY",
    desc: "Empowering industries with specialty chemicals built on purity and performance.",
    cta: "Catalogue",
  },
  {
    id: 2,
    video: "/sustain-hero.jpg",
    title: "SUSTAINABILITY",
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
    <section
      className="relative 2xl:px-28 xl:px-10 md:px-7 w-full overflow-hidden"
      /* make hero height responsive: taller on large screens */
    >
      {/* Make the hero occupy a large portion of viewport height while remaining
          balanced on smaller devices */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={slides[current].id}
            src={slides[current].video}
            alt={slides[current].title}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            loading="lazy"
            decoding="async"
          />
        </AnimatePresence>

        {/* subtle dark overlay for readable text */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/10" />
      </div>

      {/* Content area:
          - Keep left-aligned content
          - Reserve ~15% whitespace on the right by constraining content width to ~85%
          - Use responsive padding and responsive text sizes
      */}
      <div
        className="relative z-10 flex items-center h-[50vh] md:h-[50vh] lg:h-[60vh] xl:h-[70vh] px-4 md:px-8 lg:px-12"
        aria-hidden={false}
      >
        <motion.div
          key={slides[current].id + "-text"}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.7 }}
          /* content box width controls whitespace. max-w defines how much *content* can occupy.
             We set:
               - max-w-[85%] on mobile/tablet -> leaves ~15% right whitespace
               - lg:max-w-[80%] on large screens -> still within 15-20% target
          */
          className="max-w-[80%] lg:max-w-[75%] w-full"
          style={{
            /* tighter left positioning on large screens */
            paddingLeft: 0,
          }}
        >
          <h1
            className="text-white font-bold leading-tight
                         text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl"
          >
            {slides[current].title}
          </h1>

          <p
            className="mt-4 text-white/90
                        text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl max-w-2xl"
          >
            {slides[current].desc}
          </p>

          <a
            href="#"
            className="inline-flex items-center mt-6 px-4 py-2 rounded-full font-semibold
                       bg-[#199b9d] hover:bg-[#1381c4] text-white shadow-md transition
                       text-sm sm:text-base md:text-lg"
            aria-label={`${slides[current].cta} button`}
          >
            {slides[current].cta} &nbsp; →
          </a>
        </motion.div>
      </div>

      {/* Dots centered near bottom; keep them above overlay */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-3 h-3 rounded-full transition-transform ${
              current === index ? "scale-110 bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
