import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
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
    <section className="primary-bg white-text py-10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div {...fadeInUp(0.1)} className="space-y-3 ">
          {/* Tag */}
          <div className=" items-center uppercase gap-2 mt-[-4px] primary-text text-lg font-medium block hover:text-green-900 transition ">
            <Sparkles className="w-4 h-" />
            About Us
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl capitalize font-bold leading-tight">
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
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
