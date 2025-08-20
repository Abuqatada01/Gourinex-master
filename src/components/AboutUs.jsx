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
    <section className="bg-[#223828] text-[#EFF3DF] py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div {...fadeInUp(0.1)} className="space-y-6 ">
          {/* Tag */}
          <div className="flex items-center gap-2 text-brand-accent text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            About Us
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            You’re Not Alone, <br /> We’re Here.
          </h2>

          {/* Years of Experience */}
          <div>
            <p className="uppercase text-sm text-gray-400">
              Years Of Experience
            </p>
            <h3 className="text-6xl font-bold text-brand-accent">17+</h3>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xl font-semibold mb-2">
              Peaceful Mind Journey.
            </h4>
            <p className="text-[#EFF3DF] leading-relaxed">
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
            <Link to="/about-us" className="text-[#D9F82E]">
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
