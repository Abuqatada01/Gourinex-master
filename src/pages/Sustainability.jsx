import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { fadeIn } from "../Reactbits/motion";
import PerformanceIndicators from "../components/PerformanceIndicators";
import ImpactStatement from "../components/ImpactStatement";

// Example subtopics for "Environment"
const sustainabilitySections = [
  {
    title: "Environment",
    TagLine: "Preserving nature through sustainable practices.",
    description:
      "At Gourinex, sustainability is at the heart of everything we do...",
    topics: [
      {
        title: "Water Utilisation",
        short: "25% of treated water reused for cleaning operations",
        long: "Forests are vast natural environments characterized by dense vegetation consisting primarily of trees. They are essential for maintaining global biodiversity, providing habitat for countless species, and serving as carbon sinks. Different types of forests exist, including mangrove forests, boreal forests, temperate forests, and tropical rainforests.",
      },
      {
        title: "Emission Reduction",
        short: " Use of low carbon diesel to cut co2 emission 50% by 2027.",
        long: "This topic explores the social, technological, and institutional factors that influence human society. It includes aspects like history, language, beliefs, and economic systems, and how they interact with our environmental practices.",
      },
      {
        title: "Waste Management",
        short:
          "Waste generation reduced by 35% through optimized processing and RM efficiency initiatives",
        long: "This section focuses on the non-living components of the environment, such as land, water, and air. We detail our efforts to manage and protect these resources, including land-use policies, water conservation, and air quality initiatives.",
      },
    ],
  },
  {
    title: "Health, Safety & Product",
    TagLine: "Ensuring well-being and responsible products.",
    description: "Our commitment to health and safety extends to every part .",
    topics: [
      {
        title: "Occupational Health & Safety",
        short: "Details about workplace safety...",
        long: "This topic covers the measures and practices in place to protect the well-being of employees, contractors, and visitors. It includes hazard identification, risk assessment, and the implementation of controls to prevent injuries, illnesses, and other incidents.",
      },
      {
        title: "Product Safety & Quality",
        short: "Details about product safety...",
        long: "This section outlines our dedication to producing goods that are not only high-quality but also safe for consumer use. This includes complying with all relevant laws and regulations, performing rigorous testing, and providing clear instructions and warnings to consumers.",
      },
      {
        title: "Employee Wellness Programs",
        short: "Details about employee wellness initiatives...",
        long: "Beyond physical safety, we promote holistic employee wellness through programs that support mental health, physical fitness, and work-life balance. We believe a healthy workforce is a productive workforce.",
      },
    ],
  },
  {
    title: "Compliance & Quality Framework",
    TagLine: "Adhering to standards, regulations, and best practices.",
    description:
      "Our compliance and quality framework is the backbone of our operations.",
    topics: [
      {
        title: "Regulatory Compliance",
        short: "Details about legal and regulatory adherence...",
        long: "This topic details our process for identifying, understanding, and complying with all applicable laws, regulations, and standards in the regions where we operate. It's a critical component for avoiding legal issues and penalties.",
      },
      {
        title: "Quality Management Systems",
        short: "Details about our quality control processes...",
        long: "This section explains our commitment to a robust quality management system. This includes processes for product design, manufacturing, and delivery, all aimed at ensuring consistent quality and customer satisfaction.",
      },
      {
        title: "Supply Chain Audits",
        short: "Details about auditing our supply chain...",
        long: "To ensure our partners meet the same high standards, we conduct regular audits of our supply chain. This helps us confirm compliance with ethical labor practices, environmental standards, and quality requirements.",
      },
    ],
  },
  {
    title: "Code of Conduct & Ethics",
    TagLine: "Guiding principles for integrity and responsibility.",
    description:
      "Our Code of Conduct and Ethics provides a clear set of principles that guide .",
    topics: [
      {
        title: "Ethical Business Practices",
        short: "Details about our ethical principles...",
        long: "This covers our stance on issues like conflicts of interest, anti-corruption, and fair competition. It ensures that all business dealings are conducted with the highest level of integrity.",
      },
      {
        title: "Workplace Behavior",
        short: "Details about expected employee behavior...",
        long: "This section outlines our expectations for how employees should treat each other, including policies on diversity, inclusion, anti-harassment, and respect. It's crucial for fostering a positive and productive work environment.",
      },
      {
        title: "Anti-Corruption & Bribery",
        short: "Details on our anti-corruption policies...",
        long: "We have a zero-tolerance policy for all forms of corruption and bribery. This topic details our guidelines for gifts, hospitality, and interactions with government officials, ensuring all our actions are transparent and ethical.",
      },
    ],
  },
];

// Popup Modal Component

const ScrollableRow = ({ topics, onCardClick }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 100;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative group">
      {/* Cards */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide mt-4 scroll-smooth snap-x snap-mandatory px-2 -mx-2"
      >
        {topics.map((topic, i) => (
          <div
            key={i}
            className="w-48 sm:w-40 flex-shrink-0 bg-[#F5F8F6] rounded-lg border shadow-lg border-green-900 snap-start p-3 cursor-pointer transform transition-all duration-200 hover:shadow-xl"
          >
            <h3 className="text-sm sm:text-md lg:text-lg font-semibold text-gray-800 mb-2">
              {topic.title}
            </h3>
            <p className="text-xs sm:text-sm lg:text-md text-gray-600">
              {topic.short}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Sustainability = () => {
  const [selectedTopic, setSelectedTopic] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen font-sans text-gray-800">
      {/* Header */}
      <section className="relative h-[40vh] sm:h-[50vh] md:h-[60vh] flex items-center justify-center text-white overflow-hidden">
        <img
          src="/gourinexbanner.jpg"
          alt="Sustainability banner"
          className="absolute inset-0 mt-5 lg:mt-[5rem] md:mt-[5rem] w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h2
            variants={fadeIn("up", "tween", 0.1, 0.4)}
            initial="hidden"
            animate="show"
            className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 tracking-tight"
          >
            Our Sustainability Commitment
          </motion.h2>
          <motion.p
            variants={fadeIn("up", "tween", 0.2, 0.4)}
            initial="hidden"
            animate="show"
            className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mt-2"
          >
            Driving a responsible and equitable future for all.
          </motion.p>
        </div>
      </section>

      {/* Sections */}
      <div className="container w-full mx-auto px-2 lg:px-8 py-8 md:py-8 space-y-6 md:space-y-6">
        {sustainabilitySections.map((section, index) => (
          <motion.div
            variants={fadeIn("up", "spring", 0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            key={index}
            className="bg-[#F5F8F6] w-full rounded-lg shadow-sm p-4 sm:p-6 lg:p-8 border border-gray-200"
          >
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-6">
              <img
                src="/green_power.jpg"
                className="w-full md:w-2/6 max-w-md rounded-lg shadow-md"
                alt={section.title}
              />
              <div className="w-full md:w-3/5">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-green-900">
                  {section.title}
                </h2>
                <p className="text-gray-500 text-sm sm:text-base md:text-lg mt-1 italic">
                  {section.TagLine}
                </p>

                <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed mt-2">
                  {section.description}
                </p>

                <ScrollableRow
                  topics={section.topics}
                  onCardClick={setSelectedTopic}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <PerformanceIndicators />
      <ImpactStatement />
    </div>
  );
};

export default Sustainability;
