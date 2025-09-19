import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import StatsWithCountUp from "./CountUpAbout";

const AboutUs = () => {
  const fadeInUp = (delay = 0) => ({
    initial: { opacity: 0, y: 18 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.7, ease: "easeOut" },
    },
  });

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f7fdfd] via-white to-[#eefafa] text-black py-12 md:py-20 px-4 md:px-8 lg:px-12">
      {/* Decorative Gradient Circles */}
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 10 }}
        className="hidden md:block absolute -top-20 -right-20 w-72 h-72 bg-[#199b9d]/20 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ repeat: Infinity, duration: 12 }}
        className="hidden md:block absolute -bottom-28 -left-24 w-72 h-72 bg-[#1381c4]/20 rounded-full blur-3xl pointer-events-none"
      />

      {/* Pattern */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full opacity-6 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <pattern
          id="diagonalLines"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="40"
            stroke="#199b9d"
            strokeWidth="1"
            strokeOpacity="0.08"
          />
        </pattern>
        <rect width="100%" height="100%" fill="url(#diagonalLines)" />
      </svg>

      {/* Floating Shapes */}
      <motion.div
        aria-hidden
        className="hidden md:block absolute top-10 right-[30%] w-20 h-20 border-2 border-[#199b9d]/40 rounded-xl pointer-events-none"
        animate={{ rotate: [0, 12, -12, 0] }}
        transition={{ repeat: Infinity, duration: 12 }}
      />
      <motion.div
        aria-hidden
        className="hidden md:block absolute bottom-20 left-1/4 w-16 h-16 border border-[#1381c4]/40 rounded-full pointer-events-none"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ repeat: Infinity, duration: 9 }}
      />

      {/* Grid */}
      <div className="relative max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left Content */}
        <motion.div {...fadeInUp(0.08)} className="relative z-10">
          {/* Tag */}
<<<<<<< HEAD
          <div className="inline-flex items-center gap-3 px-3 py-2 rounded-full border-2 border-[#199b9d] bg-white/60 backdrop-blur-sm text-black tracking-wide text-sm md:text-base font-semibold">
            <Sparkles className="w-4 h-4 text-[#199b9d]" />
=======
          <div className="flex items-center justify-center w-50 lg:w-[12rem] px-3 py-2 rounded-full uppercase gap-2 border-2 border-[#199b9d] text-black tracking-wide text-lg secondary-font font-semibold bg-white/60 backdrop-blur-sm">
            <Sparkles className="w-5 h-5 text-[#199b9d]" />
>>>>>>> 6408d4d7aedc7b609f5f40bf0c6a1d205a34e3d7
            About Us
          </div>

          {/* Heading */}
          <h2 className="mt-6 text-2xl md:text-4xl lg:text-5xl font-bold primary-font leading-tight">
            You’re Not Alone, We’re Here.
          </h2>

          {/* Description */}
          <div className="mt-4">
            <p className="text-base md:text-md text-gray-800 leading-relaxed">
              At Gourinex Industries Pvt. Ltd., we specialize in next-gen
              specialty chemical solutions across{" "}
              <span className="font-semibold text-black">
                textiles, agrochemicals, detergents, coatings, personal care,
                and water treatment
              </span>
              . Our high-performance brands—{" "}
              <span className="font-semibold text-black">GouriNex®</span>,{" "}
              <span className="font-semibold text-black">Kridsol®</span>,{" "}
              <span className="font-semibold text-black">Gourilox®</span>{" "}
              —deliver precision-engineered emulsifiers, surfactants,
              stabilizers, and wetting agents. With strong R&D and technical
              expertise, we empower industries with tailored, high-purity
              solutions.
            </p>

            <Link
              to="/about-us"
              aria-label="Read more about Gourinex Industries"
              className="inline-block mt-5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#199b9d] to-[#1381c4] text-white font-medium hover:opacity-95 transition shadow"
            >
              Read More ➝
            </Link>
          </div>

          {/* Stats for Mobile and Desktop (lg+) - visible on sm and lg+ */}
          <div className="mt-8 hidden md:hidden lg:block">
            {/* hidden on md, visible on lg */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatsWithCountUp />
            </div>
          </div>

          {/* Stats for Mobile (always visible on small screens) */}
          <div className="mt-8 md:hidden">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatsWithCountUp />
            </div>
          </div>
        </motion.div>

        {/* Right Column: Image + Stats (for md only) */}
        <motion.div
          {...fadeInUp(0.26)}
          className="flex flex-col justify-center items-center md:top-[4.2rem] top-[2rem] relative z-10 gap-8"
        >
<<<<<<< HEAD
          <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl">
            <div className="hidden md:block absolute -top-8 right-8 w-32 h-32 bg-[#199b9d]/10 rounded-full blur-2xl pointer-events-none" />
            <img
              src="https://img.freepik.com/premium-photo/chemical-industry-plant-workers_62972-41937.jpg"
              alt="Gourinex Industries plant and team"
              loading="lazy"
              decoding="async"
              className="w-full h-auto rounded-3xl shadow-2xl border-4 border-white/20 transform transition-transform duration-400 hover:scale-[1.02]"
              style={{ objectFit: "cover" }}
            />
          </div>

          {/* Stats below image only on tablet (md) — hidden on lg to preserve desktop layout */}
          <div className="mt-0 hidden md:block lg:hidden w-full">
            <div className="grid grid-cols-1 h-[7rem] sm:grid-cols-3 gap-4">
              <StatsWithCountUp />
            </div>
          </div>
=======
          <div className="absolute lg:-top-8  lg:w-32 lg:h-32 bg-[#199b9d]/10 rounded-full blur-2xl" />
          <img
            src="https://img.freepik.com/premium-photo/chemical-industry-plant-workers_62972-41937.jpg"
            alt="About Gourinex Industries"
            className="rounded-3xl shadow-2xl lg:-right-8 border-4 border-white/20 hover:scale-105 transition-transform duration-500 relative z-10"
          />
>>>>>>> 6408d4d7aedc7b609f5f40bf0c6a1d205a34e3d7
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
