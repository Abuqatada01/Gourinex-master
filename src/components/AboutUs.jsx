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
    <section className="bg-gradient-to-br from-teal-600 via-teal-700 to-teal-900 text-white py-14 px-6 lg:px-12 relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute -top-16 -right-16 w-72 h-72 bg-teal-400 opacity-30 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-green-500 opacity-30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div {...fadeInUp(0.1)} className="space-y-5">
          {/* Tag */}
          <div className="flex items-center uppercase gap-2 text-teal-200 tracking-wide text-lg secondary-font font-semibold">
            <Sparkles className="w-5 h-5 text-yellow-300" />
            About Us
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl primary-font font-bold leading-tight">
            You’re Not Alone, <br /> We’re Here.
          </h2>

          {/* Description */}
          <div>
            <h4 className="text-2xl secondary-font font-semibold mb-3 text-yellow-300">
              Gourinex Industries Pvt. Ltd.
            </h4>
            <p className="leading-relaxed text-xl text-gray-100">
              At Gourinex Industries Pvt. Ltd., we specialize in next-gen
              specialty chemical solutions for diverse industries including
              textiles, agrochemicals, detergents, coatings, personal care, and
              water treatment. Driven by innovation and purity, our
              high-performance brands—
              <span className="text-yellow-300">GouriNex®</span>,
              <span className="text-yellow-300"> Kridsol®</span>,{" "}
              <span className="text-yellow-300">Gourilox®</span>—empower
              formulators with precision-engineered emulsifiers, surfactants,
              stabilizers, and wetting agents. Backed by strong R&D and
              technical expertise, we deliver tailored, high-purity products
              that transform process efficiency and product performance.
            </p>
            <Link
              to="/about-us"
              className="inline-block mt-4 px-5 py-2 rounded-full bg-yellow-400 text-teal-900 font-medium hover:bg-yellow-300 transition"
            >
              Read More ➝
            </Link>
          </div>

          {/* Stats Section */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Package, value: "50+", label: "Products" },
              { icon: Globe2, value: "2+", label: "Presence / Locations" },
              { icon: Users, value: "10+", label: "Customers" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                {...fadeInUp(0.2 + index * 0.2)}
                className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-lg p-5 rounded-2xl shadow-md hover:bg-white/20 transition"
              >
                <stat.icon className="w-8 h-8 text-yellow-300 mb-2" />
                <h3 className="text-2xl secondary-font font-bold">
                  {stat.value}
                </h3>
                <p className="text-sm secondary-font text-gray-200">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div {...fadeInUp(0.3)} className="flex justify-center">
          <img
            src="/green_power.jpg"
            alt="About Gourinex Industries"
            className="rounded-3xl shadow-2xl border-4 border-white/20 hover:scale-105 transition-transform duration-500"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
