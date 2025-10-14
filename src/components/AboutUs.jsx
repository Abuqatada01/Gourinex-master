import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
<<<<<<< HEAD
import StatsWithCountUp from "./CountUpAbout";

const AboutUs = () => {
  const fadeInUp = (delay = 0) => ({
    initial: { opacity: 0, y: 18 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.7, ease: "easeOut" },
=======

const AboutUs = () => {
  const fadeInUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.8, ease: "easeOut" },
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
    },
  });

  return (
<<<<<<< HEAD
    <section className="w-full page-container text-black bg-white flex flex-col justify-center items-center px-4 sm:px-6 md:px-8 lg:px-12 py-12 md:py-16 lg:py-20 ">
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
      <div className="relative max-w-[1600px]  mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <motion.div {...fadeInUp(0.08)} className="relative z-10">
          {/* Tag */}
          <div className="inline-flex items-center gap-3 px-3 py-2 rounded-full border-2 border-[#199b9d] bg-white/60 backdrop-blur-sm text-black tracking-wide text-sm md:text-base font-semibold">
            <Sparkles className="w-4 h-4 text-[#199b9d]" />
=======
    <section className="primary-bg white-text py-10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div {...fadeInUp(0.1)} className="space-y-3 ">
          {/* Tag */}
          <div className="flex items-center gap-2 mt-[-4px] primary-text text-lg font-medium block hover:text-green-900 transition ">
            <Sparkles className="w-4 h-" />
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
            About Us
          </div>

          {/* Heading */}
<<<<<<< HEAD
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
          <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl">
            <div className="hidden md:block absolute -top-5 right-8 w-32 h-32 bg-[#199b9d]/10 rounded-full blur-2xl pointer-events-none" />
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
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            You’re Not Alone, <br /> We’re Here.
          </h2>

          {/* Years of Experience
          <div>
            <p className="uppercase text-sm text-gray-400">
              Years Of Experience
            </p>
            <h3 className="text-6xl font-bold text-brand-accent">17+</h3>
          </div> */}

          {/* Description */}
          <div>
            <h4 className="text-xl font-semibold mb-2">
              Peaceful Mind Journey.
            </h4>
            <p className="white-text leading-relaxed">
              Gourinex Industries Pvt. Ltd. is a next-generation manufacturer of
              specialty chemical solutions, engineered for performance-driven
              industries across textile, agrochemicals, detergents, industrial
              cleaning, personal care, water treatment, and coatings. Built on
              our core philosophy of Next-Gen Purity, we combine technical
              precision, scalable manufacturing, and deep formulation expertise
              to deliver high-purity emulsifiers, surfactants, chelating agents,
              stabilizers, and wetting systems tailored to specific industrial
              needs.
            </p>
            <Link to="/about-us" className="accent-text">
              Read More
            </Link>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div {...fadeInUp(0.2)} className="flex justify-center">
          <img
            src="/green_power.jpg" // replace with your image
            alt="Counseling session"
            className="rounded-2xl shadow-lg"
          />
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
