import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { zoomIn } from "../Reactbits/motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const sustainabilitySections = [
  {
    title: "Environment",
    TagLine: "Preserving nature through sustainable practices.",
    description:
      " Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit libero quasi fugit et exercitationem quae reiciendis iure omnis numquam? Accusamus eligendi dolorem expedita, suscipit impedit vel harum consectetur est placeat. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit libero quasi fugit et exercitationem quae reiciendis iure omnis numquam? Accusamus eligendi dolorem expedita, suscipit impedit vel harum consectetur est placeat.",
    images: [
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
    ],
  },
  {
    title: "Health, Safety & Product",
    TagLine: "Ensuring quality, safety, and care in every product.",
    description:
      " Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit libero quasi fugit et exercitationem quae reiciendis iure omnis numquam? Accusamus eligendi dolorem expedita, suscipit impedit vel harum consectetur est placeat. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit libero quasi fugit et exercitationem quae reiciendis iure omnis numquam? Accusamus eligendi dolorem expedita, suscipit impedit vel harum consectetur est placeat.",
    images: [
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
    ],
  },
  {
    title: "COMPLIANCE & QUALITY FRAMEWORK",
    TagLine: "Preserving nature through sustainable practices.",
    description:
      " Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit libero quasi fugit et exercitationem quae reiciendis iure omnis numquam? Accusamus eligendi dolorem expedita, suscipit impedit vel harum consectetur est placeat. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit libero quasi fugit et exercitationem quae reiciendis iure omnis numquam? Accusamus eligendi dolorem expedita, suscipit impedit vel harum consectetur est placeat.",
    images: [
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
    ],
  },
  {
    title: "CODE OF CONDUCT & ETHICS",
    TagLine: "Ensuring quality, safety, and care in every product.",
    description:
      " Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit libero quasi fugit et exercitationem quae reiciendis iure omnis numquam? Accusamus eligendi dolorem expedita, suscipit impedit vel harum consectetur est placeat. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit libero quasi fugit et exercitationem quae reiciendis iure omnis numquam? Accusamus eligendi dolorem expedita, suscipit impedit vel harum consectetur est placeat.",
    images: [
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
    ],
  },
  {
    title: "PERFORMANCE INDICATORS & TARGETS",
    TagLine: "Preserving nature through sustainable practices.",
    description:
      " Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit libero quasi fugit et exercitationem quae reiciendis iure omnis numquam? Accusamus eligendi dolorem expedita, suscipit impedit vel harum consectetur est placeat. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit libero quasi fugit et exercitationem quae reiciendis iure omnis numquam? Accusamus eligendi dolorem expedita, suscipit impedit vel harum consectetur est placeat.",
    images: [
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
    ],
  },
  {
    title: "SUSTAINABILITY PROMISE",
    TagLine: "Ensuring quality, safety, and care in every product.",
    description:
      " Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit libero quasi fugit et exercitationem quae reiciendis iure omnis numquam? Accusamus eligendi dolorem expedita, suscipit impedit vel harum consectetur est placeat. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit libero quasi fugit et exercitationem quae reiciendis iure omnis numquam? Accusamus eligendi dolorem expedita, suscipit impedit vel harum consectetur est placeat.",
    images: [
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
      "/green_power.jpg",
    ],
  },
];

const ScrollableRow = ({ images, altText }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300; // px to move per click
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative group">
      {/* Left Button */}
      <button
        onClick={() => scroll("left")}
        className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-md p-2 rounded-full shadow-lg z-10 hover:bg-white transition-opacity opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft className="w-5 h-5 text-gray-700" />
      </button>

      {/* Scrollable Images */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide mt-6 scroll-smooth snap-x snap-mandatory"
      >
        {images.map((src, i) => (
          <motion.img
            whileHover={{ scale: 1.05 }}
            key={i}
            src={src}
            alt={`${altText} ${i + 1}`}
            className="w-60 h-40 md:w-72 md:h-48 lg:w-80 lg:h-56 object-cover rounded-xl shadow-lg flex-shrink-0 border border-gray-200 snap-start"
          />
        ))}
      </div>

      {/* Right Button */}
      <button
        onClick={() => scroll("right")}
        className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-md p-2 rounded-full shadow-lg z-10 hover:bg-white transition-opacity opacity-0 group-hover:opacity-100"
      >
        <ChevronRight className="w-5 h-5 text-gray-700" />
      </button>
    </div>
  );
};

const Sustainability = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="bg-[#F9FAFB] min-h-screen text-[#113E21]">
      {/* Header */}
      <section className="text-center bg-white shadow-sm">
        <div className="relative w-full mx-auto sm:h-[400px] md:h-[500px] overflow-hidden">
          <img
            src="/Sameer Agencybanner.jpg"
            alt="About Sameer Agency"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-6">
            <motion.h2
              variants={zoomIn(0.4, 0.8)}
              initial="hidden"
              animate="show"
              className="text-white text-3xl md:text-5xl font-bold mb-2 tracking-wide"
            >
              Sustainability
            </motion.h2>
          </div>
        </div>
      </section>

      {/* Intro Paragraph */}
      <section className="max-w-4xl mx-auto px-6 lg:px-20 py-10 text-center">
        <p className="text-lg text-gray-700 leading-relaxed">
          At Sameer Agency, sustainability is at the heart of everything we do.
          Our commitment extends from protecting the environment to ensuring the
          highest safety and quality standards in our products.
        </p>
      </section>

      {/* Dynamic Sections */}
      <div className="px-6 lg:px-20 py-12 space-y-16">
        {sustainabilitySections.map((section, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 lg:p-10 hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-semibold text-[#113E21]">
              {section.title}
            </h2>
            <p className="text-gray-500 mt-1 italic">{section.TagLine}</p>
            <p className="text-gray-700 mt-4 leading-relaxed">
              {section.description}
            </p>
            <ScrollableRow images={section.images} altText={section.title} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sustainability;
