import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer, textVariant } from "../Reactbits/motion";

const focusAreas = [
  {
    title: "Green Manufacturing",
    image:
      "https://i.pinimg.com/736x/78/bf/12/78bf121c4be6f76ed4381dd03be0218c.jpg",
  },
  {
    title: "Eco-Friendly Products",
    image:
      "https://i.pinimg.com/1200x/e5/65/73/e56573ad1b60b1fe0cac02c338fb8d88.jpg",
  },
  {
    title: "Waste Reduction",
    image:
      "https://i.pinimg.com/1200x/f6/05/59/f60559d2b3652ae420d27c04de57b09b.jpg",
  },
  {
    title: "Renewable Energy",
    image:
      "https://i.pinimg.com/1200x/db/16/d8/db16d8adad85db3dcebced208482cf04.jpg",
  },
  {
    title: "Water Conservation",
    image:
      "https://i.pinimg.com/1200x/49/48/45/4948459d9ecb66629b61710a26810cda.jpg",
  },
];

const Sustainability = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={staggerContainer(0.1, 0.2)}
      className="max-w-7xl mx-auto px-4 py-20 min-h-screen"
    >
      {/* Banner */}
      <motion.div
        variants={fadeIn("down", "spring", 0.2, 0.8)}
        className="rounded-3xl bg-gradient-to-r from-green-600 to-green-600 text-white text-center py-20 px-6 mb-16 shadow-xl"
      >
        <h1 className="text-4xl md:text-5xl font-bold">Sustainability</h1>
        <p className="mt-4 text-lg max-w-2xl mx-auto">
          Our journey toward a greener, safer, and more responsible future.
        </p>
      </motion.div>

      {/* Description */}
      <motion.div
        variants={fadeIn("up", "spring", 0.3, 0.8)}
        className="text-center max-w-4xl mx-auto mb-20 text-gray-700 text-lg leading-relaxed"
      >
        At Sameer Agency, sustainability isn’t just a goal—it’s a mindset. From
        sourcing raw materials to delivering our final products, we embed
        eco-conscious decisions at every step. We are committed to reducing
        carbon emissions, conserving resources, and empowering a healthier
        planet through innovation.
      </motion.div>

      {/* Topic Heading */}
      <motion.div variants={textVariant(0.2)} className="mb-8 text-center">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-green-600">
          Our Focus Areas
        </h2>
      </motion.div>

      {/* Scrollable Card Row */}
      <motion.div
        variants={fadeIn("up", "spring", 0.4, 0.8)}
        className="overflow-x-auto scroll-smooth scrollbar-hide"
      >
        <div className="flex flex-nowrap gap-6 pb-4 px-1">
          {focusAreas.map((area, index) => (
            <motion.div
              key={area.title}
              whileHover={{ scale: 1.05 }}
              className="min-w-[250px] sm:min-w-[300px] bg-white shadow-lg rounded-xl overflow-hidden transition-all duration-300 border border-gray-100"
            >
              <img
                src={area.image}
                alt={area.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {area.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Sustainability;
