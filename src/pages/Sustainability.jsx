import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  fadeIn,
  zoomIn,
  staggerContainer,
  textVariant,
} from "../Reactbits/motion";
import {
  Leaf,
  ShieldCheck,
  FileCheck,
  BookOpenCheck,
  BarChart3,
  Sparkle,
} from "lucide-react";
import { AnimatePresence } from "framer-motion";

const sustainabilityTopics = [
  {
    title: "ENVIRONMENT",
    icon: Leaf,
    thought: "Protecting our planet is not optional—it's essential.",
    summary:
      "We implement eco-design, reduce emissions, and use renewable resources to lessen .",
    more: `Our initiatives include sustainable packaging, energy-efficient processes, and continuous R&D to find safer alternatives to traditional chemicals. We're committed to minimizing water consumption, optimizing logistics, and supporting reforestation and conservation projects. We assess lifecycle impacts and report transparently on our environmental KPIs.Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum molestiae placeat fuga consequuntur voluptatum reprehenderit odio magnam nostrum corrupti magni expedita ipsum, soluta ad alias quis, nemo ea amet recusandae.`,
  },
  {
    title: "HEALTH, SAFETY & PRODUCT STEWARDSHIP",
    icon: ShieldCheck,
    thought: "Safety and wellness drive our innovation.",
    summary:
      "From production to end-use, we prioritize human and environmental safety and security.",
    more: `We train our teams extensively on safety protocols, maintain strict handling and transport procedures, and provide detailed product documentation. Our stewardship model ensures customer guidance, regulatory alignment, and periodic review of all ingredients used in manufacturing.`,
  },
  {
    title: "COMPLIANCE & QUALITY FRAMEWORK",
    icon: FileCheck,
    thought: "Our strength lies in doing things right—every time.",
    summary:
      "We adhere to ISO standards, maintain rigorous audits, and exceed global compliance norms.",
    more: `All processes are benchmarked with international standards like ISO 9001 and REACH. We conduct internal and third-party audits regularly, uphold traceability, and use digital tools to monitor quality across every batch we manufacture.`,
  },
  {
    title: "CODE OF CONDUCT & ETHICS",
    icon: BookOpenCheck,
    thought: "Transparency and ethics are non-negotiable.",
    summary:
      "We uphold a zero-tolerance policy on misconduct, ensuring integrity throughout our operations.",
    more: `Our code guides employee conduct, supplier partnerships, and stakeholder engagement. Anti-bribery, inclusion, human rights, and fair business practices are pillars of our ethical culture. Training and anonymous reporting systems support enforcement.`,
  },
  {
    title: "PERFORMANCE INDICATORS & TARGETS",
    icon: BarChart3,
    thought: "We track progress to drive lasting impact.",
    summary:
      "Every action is measured—energy, emissions, safety, water, waste, and beyond.",
    more: `We publish detailed annual sustainability reports, outlining baseline metrics and progress toward 2030 targets. This includes carbon intensity per product, LTIFR (Lost Time Injury Frequency Rate), energy efficiency, and resource circularity levels.`,
  },
  {
    title: "SUSTAINABILITY PROMISE",
    icon: Sparkle,
    thought: "We’re shaping the future responsibly.",
    summary:
      "Sustainability isn't a department—it's how we operate across all dimensions and dimensions.",
    more: `From design to delivery, we embed sustainability principles in every decision. We work with local communities, collaborate with green tech partners, and invest in scalable solutions that build a future where business and nature thrive together.`,
  },
];

const Sustainability = () => {
  const [expanded, setExpanded] = useState(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleToggle = (index) => {
    setExpanded((prev) => (prev === index ? null : index));
    // Wait for the expansion animation to apply, then scroll
    setTimeout(() => {
      cardRefs.current[index]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 200);
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={staggerContainer(0.1, 0.2)}
      className="w-full mx-auto py-20 min-h-screen px-4 sm:px-6 lg:px-12"
    >
      {/* Banner */}
      <div className="relative w-full   h-full sm:h-[400px] md:h-[500px]  overflow-hidden shadow-lg mb-12">
        <img
          src="/gourinexbanner.jpg"
          alt="About Gourinex"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center px-6">
          <motion.h2
            variants={zoomIn(0.4, 0.8)}
            className="text-white text-3xl md:text-5xl font-bold mb-2"
          >
            Sustainabilty
          </motion.h2>
          {/* <motion.p
            variants={fadeIn("up", "spring", 0.5, 0.8)}
            className="text-gray-100 text-sm md:text-lg max-w-2xl"
          >
            Pioneering specialty chemical solutions that empower industries and
            protect our planet.
          </motion.p> */}
        </div>
      </div>

      {/* Intro */}
      <motion.div
        variants={fadeIn("up", "spring", 0.3, 0.8)}
        className="text-center max-w-4xl p-2 px-4 mt-10 mx-auto mb-14 text-gray-700 text-lg leading-relaxed"
      >
        At Gourinex, sustainability isn’t just a goal—it’s a mindset. From
        sourcing raw materials to delivering our final products, we embed
        eco-conscious decisions at every step. We are committed to reducing
        carbon emissions, conserving resources, and empowering a healthier
        planet through innovation.
      </motion.div>

      {/* Section Title */}
      <motion.div variants={textVariant(0.3)} className="mb-10 text-center">
        <h2 className="text-4xl font-extrabold text-green-700">
          Our Commitment Pillars
        </h2>
      </motion.div>

      {/* Topic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start mt-8">
        {sustainabilityTopics.map((topic, index) => {
          const Icon = topic.icon;
          return (
            <motion.div
              key={topic.title}
              ref={(el) => (cardRefs.current[index] = el)}
              variants={fadeIn("up", "spring", 0.4 + index * 0.1, 0.8)}
              className="flex flex-col bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Icon className="text-green-700 w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {topic.title}
                </h3>
              </div>
              <p className="text-sm text-gray-600 italic mb-2">
                {topic.thought}
              </p>
              <p className="text-gray-700">{topic.summary}</p>

              <button
                onClick={() => handleToggle(index)}
                className="mt-4 text-left inline-block text-green-600 font-medium hover:underline focus:outline-none"
              >
                Read More
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Modal View */}
      <AnimatePresence>
        {expanded !== null && (
          <motion.div
            key="modal"
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpanded(null)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="bg-white max-w-4xl w-full min-h-[50rem] rounded-xl p-8 shadow-2xl z-50 overflow-y-auto"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-green-100 p-3 rounded-full">
                  {React.createElement(sustainabilityTopics[expanded].icon, {
                    className: "text-green-700 w-6 h-6",
                  })}
                </div>
                <h3 className="text-2xl font-bold text-gray-800">
                  {sustainabilityTopics[expanded].title}
                </h3>
              </div>
              <p className="text-md text-gray-600 italic mb-4">
                {sustainabilityTopics[expanded].thought}
              </p>
              <p className="text-gray-700 text-base whitespace-pre-line">
                {sustainabilityTopics[expanded].more}
              </p>

              <button
                onClick={() => setExpanded(null)}
                className="mt-6 inline-block text-green-600 font-medium hover:underline focus:outline-none"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default Sustainability;
