import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  { video: "/Sameer Agencybanner.jpg" },
  { video: "/Sameer Agencybanner.jpg" },
  { video: "/Sameer Agencybanner.jpg" },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handlePrev = () =>
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const handleNext = () =>
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  const fadeInUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.8, ease: "easeOut" },
    },
  });

  return (
    <section className="w-full mt-16 relative">
      {/* Carousel */}
      <div className="relative w-full h-[270px] md:h-[600px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={slides[currentSlide].video}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.6 }}
          />
          {/* <img
            src="/Sameer Agencybanner.jpg"
            className="absolute inset-0 w-full h-full object-cover"
          /> */}
        </AnimatePresence>

        {/* Controls */}
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow-md z-10"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow-md z-10"
        >
          <ChevronRight />
        </button>

        {/* Download Button */}
        <a
          href="/catalogue.pdf"
          className="absolute top-6 right-4 z-20 bg-green-900 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-full shadow transition"
        >
          Download Catalogue
        </a>
      </div>

      {/* About Us */}
      <div className="w-full lg:w-[85%] mx-auto px-4 mt-[0rem] sm:px-6 py-16">
        <motion.h2
          className="text-center text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
          {...fadeInUp(0.1)}
        >
          About Us
        </motion.h2>

        <div className="space-y-6 text-base sm:text-lg text-gray-700 leading-relaxed text-justify">
          <motion.p {...fadeInUp(0.2)}>
            Trusted by Industry Leaders Across 10+ Sectors, Sameer Agency
            Industries Pvt Ltd is a fast-growing Indian manufacturer of
            high-performance specialty chemicals, serving both global and
            domestic markets. Our diverse portfolio supports industries
            including textile processing, agrochemicals, detergents, industrial
            cleaning, and coatings. Trusted by Industry Leaders Across 10+
            Sectors, Sameer Agency Industries Pvt Ltd is a fast-growing Indian
            manufacturer of high-performance specialty chemicals, serving both
            global and domestic markets. Our diverse portfolio supports
            industries including textile processing, agrochemicals, detergents,
            industrial cleaning, and coatings.
          </motion.p>
          <motion.p {...fadeInUp(0.3)}>
            Our commitment to innovation drives us to deliver cutting-edge
            products and customized solutions tailored to the unique needs of
            our clients. Backed by deep application expertise and a focus on
            next-gen purity, we enable industries to achieve measurable
            improvements in performance, quality, and scalability. Our
            commitment to innovation drives us to deliver cutting-edge products
            and customized solutions tailored to the unique needs of our
            clients. Backed by deep application expertise and a focus on
            next-gen purity, we enable industries to achieve measurable
            improvements in performance, quality, and scalability.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
