import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../Reactbits/motion";
import PerformanceIndicators from "../components/PerformanceIndicators";
import ImpactStatement from "../components/ImpactStatement";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

// Example subtopics for "Environment"
const sustainabilitySections = [
  {
    title: "Environment",
    TagLine: "Preserving nature through sustainable practices.",
    img: "/sustain1.jpeg",
    description:
      "At Gourinex, sustainability is at the heart of everything we do. Our initiatives focus on conserving natural resources, reducing emissions, and promoting environmental stewardship across all operations.",
    link: "environment",
    topics: [
      {
        title: "Water Utilisation",
        short: "25% of treated water reused for cleaning operations",
        long: "We maximize water efficiency by recycling treated water in cleaning operations, significantly reducing freshwater consumption while maintaining production standards.",
      },
      {
        title: "Emission Reduction",
        short: "Use of low carbon diesel to cut CO2 emissions by 50% by 2027",
        long: "Through adopting cleaner fuels, optimizing energy use, and investing in green technologies, we aim to halve CO2 emissions by 2027.",
      },
      {
        title: "Waste Management",
        short:
          "Waste generation reduced by 35% through optimized processing and RM efficiency initiatives",
        long: "We implement circular waste strategies, minimizing landfill use and maximizing recycling and reuse of materials throughout our operations.",
      },
    ],
  },
  {
    title: "Health, Safety & Product",
    TagLine: "Ensuring well-being and responsible products.",
    img: "/sustain2.jpeg",
    description:
      "Our commitment to health and safety extends to every part of our production and employee environment, ensuring both people and products are protected.",
    link: "health",
    topics: [
      {
        title: "Occupational Health & Safety",
        short: "Details about workplace safety",
        long: "We prioritize safe working conditions, continuous training, and proactive risk management to protect employees.",
      },
      {
        title: "Product Safety & Quality",
        short: "Details about product safety",
        long: "Rigorous quality checks and safety protocols guarantee products meet the highest standards.",
      },
      {
        title: "Employee Wellness Programs",
        short: "Details about employee wellness initiatives",
        long: "Holistic programs support mental, physical, and social well-being for a healthy workforce.",
      },
    ],
  },
  {
    title: "Compliance & Quality Framework",
    TagLine: "Adhering to standards, regulations, and best practices.",
    img: "/sustain3.jpeg",
    description:
      "Our compliance and quality framework is the backbone of our operations, ensuring consistency, legal adherence, and ethical practices.",
    link: "compliance-quality-framework",
    topics: [
      {
        title: "Regulatory Compliance",
        short: "Legal and regulatory adherence",
        long: "We continuously monitor and comply with regional and international regulations to mitigate risks.",
      },
      {
        title: "Quality Management Systems",
        short: "Quality control processes",
        long: "Systematic quality protocols maintain high standards across production and delivery.",
      },
      {
        title: "Supply Chain Audits",
        short: "Auditing our supply chain",
        long: "Regular audits ensure partners meet ethical, quality, and environmental standards.",
      },
    ],
  },
  {
    title: "Code of Conduct & Ethics",
    TagLine: "Guiding principles for integrity and responsibility.",
    img: "/sustain4.jpeg",
    description:
      "Our Code of Conduct and Ethics provides clear principles guiding transparent and ethical operations in every aspect of our business.",
    link: "code-of-conduct-ethics",
    topics: [
      {
        title: "Ethical Business Practices",
        short: "Principles of integrity",
        long: "All business dealings are conducted with honesty, fairness, and anti-corruption measures.",
      },
      {
        title: "Workplace Behavior",
        short: "Expected employee behavior",
        long: "Policies foster diversity, inclusion, respect, and a positive working environment.",
      },
      {
        title: "Anti-Corruption & Bribery",
        short: "Zero-tolerance policy",
        long: "Strict guidelines prevent bribery and corruption, ensuring transparency in all actions.",
      },
    ],
  },
];

// Carousel data derived from sustainabilitySections
const carouselData = sustainabilitySections.map((section) => ({
  title: section.title,
  description: section.TagLine,
  link: section.link,
  image: "/green_power.jpg", // Using the same image for all for consistency
}));

const ScrollableRow = ({ topics, onCardClick }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-4">
    {topics.map((topic, i) => (
      <div
        key={i}
        onClick={() => onCardClick(topic)}
        className="bg-[#F5F8F6] rounded-lg border shadow-md border-green-900 p-3 cursor-pointer transition-transform duration-200 hover:shadow-xl hover:scale-[1.02]"
      >
        <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2">
          {topic.title}
        </h3>
        <p className="text-sm sm:text-base text-gray-600">{topic.short}</p>
      </div>
    ))}
  </div>
);

const Sustainability = () => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    // Check if URL has a hash and scroll to that section
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 300);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Update URL hash
      window.history.pushState(null, null, `#${sectionId}`);
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      {/* Carousel Section */}

      {/* Banner */}
      <section className="relative h-[50vh]  flex items-center justify-center text-white overflow-hidden">
        <img
          src="/gourinexbanner.jpg"
          alt="Sustainability banner"
          className="absolute inset-0 mt-4 md:mt-[5rem] w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h2
            variants={fadeIn("up", "tween", 0.1, 0.4)}
            initial="hidden"
            animate="show"
            className="text-3xl sm:text-4xl md:text-5xl uppercase lg:text-6xl font-bold mb-2 tracking-tight"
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

      {/* Main Sections */}
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 md:px-8 py-4 md:py-12 space-y-6 md:space-y-8">
        {sustainabilitySections.map((section, index) => (
          <motion.div
            id={section.link}
            variants={fadeIn("up", "spring", 0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            key={index}
            className="w-full rounded-lg p-2 sm:p-4 md:p-6"
          >
            <div
              className={`flex flex-col w-full md:flex-row justify-center items-center gap-4 md:gap-6 ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <img
                src={`${section.img}`}
                // src="sustain1.jpeg"
                className="w-full md:w-2/6 rounded-lg shadow-md object-cover"
                alt={section.title}
              />
              {console.log(section.img)}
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

      {/* Performance & Impact Components */}
      <PerformanceIndicators />
      <ImpactStatement />
    </div>
  );
};

export default Sustainability;
