import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../Reactbits/motion";
import PerformanceIndicators from "../components/PerformanceIndicators";
import ImpactStatement from "../components/ImpactStatement";

const sustainabilitySections = [
  {
    title: "🌍 ENVIRONMENT",
    TagLine: "Reducing Impact. Improving Efficiency. Sustaining Resources.",
    img: "https://tse3.mm.bing.net/th/id/OIP.dHDl03xkO57FedQp1WNbswHaEi?pid=Api&P=0&h=180",
    description:
      "Our environmental initiatives focus on three core domains: Water Management, CO₂ Emission Reduction, and Waste Circularity. While we are a young company, our systems are designed to scale up with minimal environmental burden.",
    link: "environment",
    topics: [
      {
        title: "🚰 Water Utilisation",
        short:
          "75% of treated water reused for cleaning operations & in cooling tower.",
        long: "We maximize water efficiency by recycling treated water in cleaning operations, significantly reducing freshwater consumption while maintaining production standards.",
      },
      {
        title: "♨️ Emission Reduction",
        short: "Use of low carbon diesel to cut CO2 emissions by 50% by 2027",
        long: "Through adopting cleaner fuels, optimizing energy use, and investing in green technologies, we aim to halve CO2 emissions by 2027.",
      },
      {
        title: "🚮 Waste Management",
        short:
          "Waste generation reduced by 35% through optimized processing and RM efficiency initiatives",
        long: "We implement circular waste strategies, minimizing landfill use and maximizing recycling and reuse of materials throughout our operations.",
      },
    ],
  },
  {
    title: "🛡️ HEALTH, SAFETY & PRODUCT STEWARDSHIP",
    TagLine: "Safety by Design. Wellness by Culture.",
    img: "https://tse3.mm.bing.net/th/id/OIP.H67MooGbsoRLPCguXzTfZQHaE7?pid=Api&P=0&h=180",
    description:
      "We prioritize the health and safety of our employees, customers, and communities through a culture of proactive training, safe product design, and compliance with global standards.",
    link: "health",
    topics: [
      {
        title: "👷 OHS",
        short:
          "Zero harm goal with 100% PPE Policy & Daily safety tool-box talks and incident tracking dashboard in place.",
        long: "We prioritize safe working conditions, continuous training, and proactive risk management to protect employees.",
      },
      {
        title: "⚠️ PRODUCT SAFETY",
        short:
          "Biodegradability and toxicity tests to be introduced by 2026. Develop SDS for all products according to GHS standards.",
        long: "Rigorous quality checks and safety protocols guarantee products meet the highest standards.",
      },
      {
        title: "⛑️ CUSTOMER SAFETY",
        short:
          "Active support to customers for handling instructions, compatibility, and application trials. Planning product stewardship reports for all major products by 2027.",
        long: "We provide holistic support, including application trials and safety instructions, ensuring customer well-being and safe use of products.",
      },
    ],
  },
  {
    title: "📜 COMPLIANCE & QUALITY FRAMEWORK",
    TagLine: "Certified for Trust. Built for Performance.",
    img: "/sustain3.jpeg",
    description:
      "We integrate compliance, quality, and ethical practices into our operational DNA to ensure transparency, traceability, and trustworthiness across every stakeholder interaction.",
    link: "compliance-quality-framework",
    topics: [
      {
        title: "🥇 ISO 9001 (Quality)",
        short:
          "Ensuring consistent product quality & customer satisfaction through globally recognized standards.",
        long: "We are ISO 9001 certified, ensuring globally recognized standards for quality management and customer satisfaction.",
      },
      {
        title: "🌱 ISO 14001 (Environment)",
        short:
          "Committed to sustainable practices and minimizing environmental impact.",
        long: "Our ISO 14001 certification demonstrates our commitment to sustainable practices and minimizing environmental footprint.",
      },
      {
        title: "❤️ ISO 45001 (H&S)",
        short:
          "Prioritizing workplace safety and employee well-being at every stage.",
        long: "Certified under ISO 45001, we prioritize workplace safety and employee well-being at every stage of our operations.",
      },
    ],
  },
  {
    title: "⚖️ CODE OF CONDUCT & ETHICS",
    TagLine: "Chemistry Rooted in Conscience",
    img: "https://tse1.mm.bing.net/th/id/OIP.3ePjqOfK7YwE1Ca_2390ZAHaE8?pid=Api&P=0&h=180",
    description:
      "At Gourinex, we believe integrity is not optional — it’s operational. Our internal code of conduct ensures fairness, transparency, and respect across all departments and stakeholders.",
    link: "code-of-conduct-ethics",
    topics: [
      {
        title: "👨🏿‍🤝‍👨🏼 ZERO TOLERANCE",
        short:
          "To bribery, corruption, child labor, or discriminatory practices.",
        long: "We enforce a strict zero-tolerance policy against bribery, corruption, child labor, or discriminatory practices.",
      },
      {
        title: "👷 FAIR LABOUR & DIVERSITY",
        short: "Ensured through an equal-opportunity employment policy.",
        long: "We are committed to fair labor practices and diversity through an equal-opportunity employment policy.",
      },
      {
        title: "🔐DATA PRIVACY",
        short:
          "Client confidentiality maintained through strict digital protocols.",
        long: "We ensure confidentiality through strong digital protocols and responsible data handling.",
      },
    ],
  },
];

const ScrollableRow = ({ topics, onCardClick }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 mt-4">
    {topics.map((topic, i) => (
      <div
        key={i}
        onClick={() => onCardClick(topic)}
        className="bg-[#F5F8F6] text-center rounded-lg border shadow-md border-green-900 p-2 cursor-pointer transition-transform duration-200 hover:shadow-xl hover:scale-[1.02]"
      >
        <h3 className="text-sm md:text-md lg:text-lg secondary-font font-semibold text-gray-800 mb-2">
          {topic.title}
        </h3>
        <p className="text-xs md:text-xs text-left lg:text-sm secondary-font text-gray-600 leading-relaxed">
          {topic.short}
        </p>
      </div>
    ))}
  </div>
);

const SustainabilityPage = () => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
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

  return (
    <div className="bg-white  min-h-screen font-sans text-gray-800">
      {/* Banner */}
      <section className="relative lg:h-[70vh] h-[50vh] overflow-hidden">
        <img
          src="https://amaris.com/wp-content/uploads/2023/02/coe-sustainability-scaled.jpg"
          alt="Sustainability banner"
          className="absolute inset-0 mt-4 md:mt-[5rem] w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute bottom-4 left-8 lg:left-35 md:bottom-8 md:left-8 z-10 max-w-4xl">
          <motion.h2
            variants={fadeIn("up", "tween", 0.1, 0.4)}
            initial="hidden"
            animate="show"
            className="text-3xl bg-[#1381c4] px-4 pb-4 pt-5 relative text-center text-white  sm:text-4xl md:text-5xl primary-font uppercase lg:text-5xl font-bold mb- tracking-tight rounded-md"
          >
            Sustainability
          </motion.h2>
        </div>
      </section>

      {/* Header Intro */}
      <section className="lg:mx-[5rem] mt-2 2xl:mx-[6rem] mx-auto px-4 py-12 bg-white/10 text-left backdrop-blur-md rounded-2xl p-6 md:p-10  shadow-lg ">
        <h2 className="text-3xl lg:text-5xl primary-font uppercase font-bold text-center mt-4 lg:mt-4  bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
          Sustainability at Gourinex Industries Pvt Ltd
        </h2>
        <h3 className="text-lg secondary-font sm:text-xl secondary-font md:text-2xl text-center secondary-font text-gray-700 font-medium mb-4">
          Empowering Progress Through Responsible Chemistry
        </h3>
        <p className="text-gray-600 leading-relaxed text-base sm:text-lg secondary-font">
          At Gourinex, sustainability is more than a policy — it’s our promise.
          As an emerging force in specialty chemicals, we have adopted a
          sustainability-first approach that balances economic growth,
          environmental responsibility, and social impact. Guided by global best
          practices from industry leaders and rooted in local commitment, we aim
          to build a future where chemistry enhances life without compromising
          the planet.
        </p>
      </section>

      {/* Main Sections */}
      <div className="lg:mx-[5rem] 2xl:mx-[6rem] mx-auto px-4 py-12 ">
        {sustainabilitySections.map((section, index) => (
          <motion.div
            id={section.link}
            variants={fadeIn("up", "spring", 0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            key={index}
            className="w-full mb-8 lg:mb-[3rem] scroll-mt-[15rem]"
          >
            <div
              className={`flex flex-col justify-center md:flex-row items-center gap-10 ${
                index % 2 === 0
                  ? "md:flex-row text-left md:text-left" // First, third, fifth...
                  : "md:flex-row-reverse text-left md:text-left" // Second, fourth, sixth...
              }`}
            >
              <img
                src={section.img}
                className="w-full md:w-3/6 rounded-lg shadow-lg object-cover"
                alt={section.title}
              />
              <div className="w-full md:w-3/5">
                <h2 className="text-lg  secondary-font sm:text-lg md:text-xl lg:text-2xl font-semibold text-[#199b9d] ">
                  {section.title}
                </h2>
                <p className="text-gray-900 text-md  secondary-font sm:text-ms md:text-lg lg:text-xl font-semibold italic">
                  {section.TagLine}
                </p>
                <p className="text-gray-600 text-sm sm:text-base md:text-sm secondary-font leading-relaxed mt-1">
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
      <div className=" ">
        <PerformanceIndicators />
        <ImpactStatement />
      </div>
    </div>
  );
};

export default SustainabilityPage;
