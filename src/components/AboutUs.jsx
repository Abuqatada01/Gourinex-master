import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Package, Globe2, Users } from "lucide-react";
import { Link } from "react-router-dom";

const AboutUs = () => {
  const fadeInUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.8, ease: "easeOut" },
    },
  });

  return (
    <section className="bg-gradient-to-br from-[#f7fdfd] via-white to-[#eefafa] text-black py-20 px-6 lg:px-12 relative overflow-hidden">
      {/* Decorative Gradient Circles */}
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 8 }}
        className="absolute -top-20 -right-20 w-96 h-96 bg-[#199b9d]/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 10 }}
        className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#1381c4]/20 rounded-full blur-3xl"
      />

      {/* Geometric Lines / Shapes */}
      <svg
        className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Diagonal Lines */}
        <pattern
          id="diagonalLines"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y="0"
            x2="0"
            y2="40"
            stroke="#199b9d"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
        </pattern>
        <rect width="100%" height="100%" fill="url(#diagonalLines)" />
      </svg>

      {/* Floating Geometric Shapes */}
      <motion.div
        className="absolute top-10 right-1/3 w-20 h-20 border-2 border-[#199b9d]/40 rounded-xl"
        animate={{ rotate: [0, 15, -15, 0] }}
        transition={{ repeat: Infinity, duration: 12 }}
      />
      <motion.div
        className="absolute bottom-20 left-1/4 w-16 h-16 border border-[#1381c4]/40 rounded-full"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />

      <div className="relative  max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div {...fadeInUp(0.1)} className="space-y-6 relative z-10">
          {/* Tag */}
          <div className="flex items-center justify-center w-28 lg:w-[12rem] px-3 py-2 rounded-full uppercase gap-2 border-2 border-[#199b9d] text-black tracking-wide text-lg secondary-font font-semibold bg-white/60 backdrop-blur-sm">
            <Sparkles className="w-5 h-5 text-[#199b9d]" />
            About Us
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl mb-0 primary-font font-bold leading-tight">
            You’re Not Alone, <br /> We’re Here.
          </h2>

          {/* Description */}
          <div>
            <p className="leading-relaxed text-lg md:text-xl text-gray-800">
              At Gourinex Industries Pvt. Ltd., we specialize in next-gen
              specialty chemical solutions across{" "}
              <span className=" text-black font-semibold">
                textiles, agrochemicals, detergents, coatings, personal care,
                and water treatment
              </span>
              . Our high-performance brands—
              <span className="text-black font-semibold"> GouriNex®</span>,
              <span className="text-black font-semibold"> Kridsol®</span>,{" "}
              <span className="text-black font-semibold"> Gourilox®</span>
              —deliver precision-engineered emulsifiers, surfactants,
              stabilizers, and wetting agents. With strong R&D and technical
              expertise, we empower industries with tailored, high-purity
              solutions.
            </p>
            <Link
              to="/about-us"
              className="inline-block mt-5 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#199b9d] to-[#1381c4] text-white font-medium hover:opacity-90 transition shadow-md"
            >
              Read More ➝
            </Link>
          </div>

          {/* Stats Section */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Package, value: "50+", label: "Products" },
              { icon: Globe2, value: "2+", label: "Locations" },
              { icon: Users, value: "10+", label: "Customers" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                {...fadeInUp(0.2 + index * 0.2)}
                className="flex flex-col border-2 border-[#199b9d] items-center justify-center bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition group relative overflow-hidden"
              >
                {/* geometric accent behind icon */}
                <div className="absolute inset-0 opacity-10">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full"
                  >
                    <polygon
                      points="0,100 100,0 200,100"
                      fill="none"
                      stroke="url(#gradStroke)"
                      strokeWidth="1"
                    />
                    <defs>
                      <linearGradient
                        id="gradStroke"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#199b9d" />
                        <stop offset="100%" stopColor="#1381c4" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* icon with gradient background */}
                <div className="w-14 h-14 flex items-center justify-center rounded-full icon-gradient mb-3 group-hover:scale-110 transition-transform relative z-10">
                  <stat.icon className="w-7 h-7 text-[#199b9d]" />
                </div>

                {/* value + label */}
                <h3 className="text-2xl secondary-font font-bold text-gray-900 relative z-10">
                  {stat.value}
                </h3>
                <p className="text-sm secondary-font text-gray-600 relative z-10">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          {...fadeInUp(0.3)}
          className="flex justify-center relative z-10"
        >
          <div className="absolute -top-8  w-32 h-32 bg-[#199b9d]/10 rounded-full blur-2xl" />
          <img
            src="https://img.freepik.com/premium-photo/chemical-industry-plant-workers_62972-41937.jpg"
            alt="About Gourinex Industries"
            className="rounded-3xl shadow-2xl -right-8 border-4 border-white/20 hover:scale-105 transition-transform duration-500 relative z-10"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
