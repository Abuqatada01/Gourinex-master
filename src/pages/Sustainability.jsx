<<<<<<< HEAD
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
=======
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { fadeIn } from "../Reactbits/motion";

// Example subtopics for "Environment"
const sustainabilitySections = [
  {
    title: "Environment",
    TagLine: "Preserving nature through sustainable practices.",
    description:
      "At Gourinex, sustainability is at the heart of everything we do...",
    topics: [
      {
        title: "Biological Environment",
        short:
          "Forests are vast natural environments characterized by dense vegetation...",
        long: "Forests are vast natural environments characterized by dense vegetation consisting primarily of trees. They are essential for maintaining global biodiversity, providing habitat for countless species, and serving as carbon sinks. Different types of forests exist, including mangrove forests, boreal forests, temperate forests, and tropical rainforests.",
      },
      {
        title: "Cultural Environment",
        short:
          "Details about cultural environment. Details about cultural environment...",
        long: "This topic explores the social, technological, and institutional factors that influence human society. It includes aspects like history, language, beliefs, and economic systems, and how they interact with our environmental practices.",
      },
      {
        title: "Physical Environment",
        short:
          "Details about physical environment.Details about physical environment...",
        long: "This section focuses on the non-living components of the environment, such as land, water, and air. We detail our efforts to manage and protect these resources, including land-use policies, water conservation, and air quality initiatives.",
      },
      {
        title: "Forest Environment",
        short:
          "Details about forest environment.Details about forest environment...",
        long: "Our focus on forests goes beyond simple conservation. We are committed to responsible forestry, reforestation projects, and supporting certified sustainable timber practices to ensure the long-term health of forest ecosystems.",
      },
      {
        title: "Urban Environment",
        short:
          "Details about urban environment.Details about forest environment...",
        long: "This topic addresses the specific challenges of sustainability in urban settings, including waste management, green building standards, and promoting urban green spaces to improve quality of life and biodiversity.",
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
      },
    ],
  },
  {
<<<<<<< HEAD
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
=======
    title: "Health, Safety & Product",
    TagLine: "Ensuring well-being and responsible products.",
    description:
      "Our commitment to health and safety extends to every part of our operations, from our employees to the end user of our products. We prioritize creating a secure work environment and ensuring our products are safe and reliable.",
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
      {
        title: "Emergency Preparedness & Response",
        short: "Details about emergency procedures...",
        long: "We maintain comprehensive plans and regular training to prepare for and respond to any emergencies, such as natural disasters, chemical spills, or other unforeseen events. The safety of our people is our top priority.",
      },
      {
        title: "Hazardous Materials Management",
        short: "Details about handling hazardous materials...",
        long: "This topic covers the safe handling, storage, and disposal of all hazardous materials used in our operations. We follow strict protocols to protect our employees and the environment from potential harm.",
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
      },
    ],
  },
  {
<<<<<<< HEAD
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
=======
    title: "Compliance & Quality Framework",
    TagLine: "Adhering to standards, regulations, and best practices.",
    description:
      "Our compliance and quality framework is the backbone of our operations, ensuring we meet or exceed all legal and industry standards. This systematic approach helps us manage risk, maintain high-quality products, and build trust with our stakeholders.",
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
      {
        title: "Data Privacy & Security",
        short: "Details about data protection...",
        long: "We are committed to protecting our customers' and employees' data. This topic outlines our policies and technologies for ensuring data privacy, security, and compliance with data protection laws like GDPR.",
      },
      {
        title: "Internal Controls",
        short: "Details about internal checks and balances...",
        long: "We have established a system of internal controls to prevent fraud, ensure the accuracy of financial reporting, and promote operational efficiency. These controls are regularly reviewed and updated.",
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
      },
    ],
  },
  {
<<<<<<< HEAD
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
=======
    title: "Code of Conduct & Ethics",
    TagLine: "Guiding principles for integrity and responsibility.",
    description:
      "Our Code of Conduct and Ethics provides a clear set of principles that guide the actions and decisions of all our employees. It establishes a culture of integrity, honesty, and accountability, which is essential for building a strong and trusted organization.",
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
      {
        title: "Confidentiality & Intellectual Property",
        short: "Details on protecting sensitive information...",
        long: "Employees are expected to protect confidential company information and intellectual property. This topic outlines the importance of confidentiality agreements and proper information handling to safeguard our assets.",
      },
      {
        title: "Whistleblower Protection",
        short: "Details on reporting misconduct...",
        long: "We provide a safe and confidential way for employees to report any unethical or illegal behavior without fear of retaliation. This policy ensures that our ethical standards are upheld at all levels of the company.",
      },
    ],
  },
  {
    title: "Performance Indicators & Targets",
    TagLine: "Measuring success and driving continuous improvement.",
    description:
      "We use a data-driven approach to track our progress towards our strategic goals. Our key performance indicators (KPIs) and targets help us measure success, identify areas for improvement, and hold ourselves accountable for our performance.",
    topics: [
      {
        title: "Financial Performance",
        short: "Details about financial metrics...",
        long: "This includes key financial KPIs such as revenue growth, profitability, and return on investment, which are essential for assessing our economic health.",
      },
      {
        title: "Sustainability Metrics",
        short: "Details about environmental and social targets...",
        long: "This section focuses on our targets related to our sustainability promise, such as reducing carbon emissions, minimizing waste, and improving social responsibility.",
      },
      {
        title: "Employee Engagement Metrics",
        short: "Details about tracking employee satisfaction...",
        long: "We measure employee satisfaction and engagement through regular surveys and feedback channels. These metrics are crucial for ensuring a positive workplace culture and high retention rates.",
      },
      {
        title: "Customer Satisfaction & Quality",
        short: "Details about customer feedback metrics...",
        long: "This topic covers how we measure customer satisfaction, including metrics like Net Promoter Score (NPS) and customer feedback. This data helps us improve our products and services continuously.",
      },
      {
        title: "Operational Efficiency Targets",
        short: "Details about improving operational efficiency...",
        long: "We set targets to improve operational efficiency, such as reducing energy consumption, streamlining processes, and minimizing waste. These efforts lead to cost savings and a smaller environmental footprint.",
      },
    ],
  },
  {
    title: "Sustainability Promise",
    TagLine: "A commitment to a better future for people and the planet.",
    description:
      "Our sustainability promise is our long-term commitment to a more responsible and equitable world. It outlines our dedication to integrating environmental, social, and economic considerations into all our business decisions, ensuring a positive impact for future generations.",
    topics: [
      {
        title: "Environmental Stewardship",
        short: "Details on our environmental goals...",
        long: "This covers our initiatives to protect the natural world, including our efforts to reduce our carbon footprint, conserve water, and responsibly manage waste. It is directly tied to our broader environmental goals.",
      },
      {
        title: "Social Responsibility",
        short: "Details on our social impact...",
        long: "This section highlights our commitment to social well-being, including fair labor practices, community engagement, and supporting diversity and inclusion within our organization and supply chain.",
      },
      {
        title: "Sustainable Sourcing",
        short: "Details on responsible sourcing...",
        long: "We are committed to sourcing our materials from suppliers who adhere to sustainable and ethical practices. This includes certifications for fair trade, organic, and environmentally friendly products.",
      },
      {
        title: "Community Engagement",
        short: "Details on our community involvement...",
        long: "We actively engage with the communities where we operate through partnerships, volunteering, and charitable contributions. Our goal is to be a positive force in local economic and social development.",
      },
      {
        title: "Circular Economy Initiatives",
        short: "Details on our circular economy efforts...",
        long: "This topic explains our commitment to a circular economy, where we design our products to be reused, refurbished, or recycled. This helps us minimize waste and maximize resource efficiency.",
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
      },
    ],
  },
];

<<<<<<< HEAD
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
=======
// Popup Modal Component
const Modal = ({ topic, onClose }) => {
  if (!topic) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 p-4"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="bg-[#F5F8F6] rounded-lg max-w-xl w-full p-6 relative shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black transition-colors"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>
        <h2 className="text-4xl font-semibold text-gray-800 mb-2">
          {topic.title}
        </h2>
        <p className="text-gray-600 text-lg lg:text-xl leading-snug">
          {topic.long}
        </p>
      </motion.div>
    </motion.div>
  );
};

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
      {/* Left Button */}
      <button
        onClick={() => scroll("left")}
        className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 bg-white/70 backdrop-blur-sm p-2 rounded-full shadow z-10 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
        aria-label="Scroll left"
      >
        <ChevronLeft className="w-5 h-5 text-gray-700" />
      </button>

      {/* Cards */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide mt-4 scroll-smooth snap-x snap-mandatory px-2 -mx-2"
      >
        {topics.map((topic, i) => (
          <div
            // variants={fadeIn("up", "spring", i * 0.05, 0.5)}
            // initial="hidden"
            // whileInView="show"
            // viewport={{ once: true, amount: 0.25 }}
            // whileHover={{ y: -2 }}
            // transition={{ type: "tween", duration: 0.1 }}
            // key={i}
            onClick={() => onCardClick(topic)}
            className="w-64 flex-shrink-0 bg-[#F5F8F6] rounded-lg border shadow-lg border-green-900 snap-start p-4 cursor-pointer transform transition-all duration-200"
          >
            <h3 className="text-lg lg:text-xl font-semibold text-gray-800 mb-2">
              {topic.title}
            </h3>
            <p className="text-gray-500 text-sm lg:text-lg line-clamp-3 leading-tight">
              {topic.short}
            </p>
          </div>
        ))}
      </div>

      {/* Right Button */}
      <button
        onClick={() => scroll("right")}
        className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 bg-white/70 backdrop-blur-sm p-2 rounded-full shadow z-10 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
        aria-label="Scroll right"
      >
        <ChevronRight className="w-5 h-5 text-gray-700" />
      </button>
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
      <section className="relative h-96 flex items-center justify-center text-white overflow-hidden">
        <img
          src="/gourinexbanner.jpg"
          alt="Sustainability banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-4">
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
          <motion.h2
            variants={fadeIn("up", "tween", 0.1, 0.4)}
            initial="hidden"
            animate="show"
<<<<<<< HEAD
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
=======
            className="text-white text-3xl md:text-5xl font-bold mb-2 tracking-tight"
          >
            Our Sustainability Commitment
          </motion.h2>
          <motion.p
            variants={fadeIn("up", "tween", 0.2, 0.4)}
            initial="hidden"
            animate="show"
            className="text-lg md:text-xl text-gray-200"
          >
            Driving a responsible and equitable future for all.
          </motion.p>
        </div>
      </section>

      {/* Sections */}
      <div className="container mx-auto px-4 lg:px-8 py-12 space-y-8">
        {sustainabilitySections.map((section, index) => (
          <motion.div
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
            variants={fadeIn("up", "spring", 0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            key={index}
<<<<<<< HEAD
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
=======
            className="bg-[#F5F8F6] rounded-lg shadow-sm p-6 lg:p-8 border border-gray-200"
          >
            <div className="mb-4">
              <h2 className="text-4xl font-semibold text-green-900">
                {section.title}
              </h2>
              <p className="text-gray-500 lg:text-lg mt-1 italic text-base">
                {section.TagLine}
              </p>
            </div>
            <p className="text-gray-600 lg:text-lg leading-snug text-base">
              {section.description}
            </p>

            <ScrollableRow
              topics={section.topics}
              onCardClick={setSelectedTopic}
            />
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
          </motion.div>
        ))}
      </div>

<<<<<<< HEAD
      {/* Performance & Impact Components */}
      <div className=" ">
        <PerformanceIndicators />
        <ImpactStatement />
      </div>
=======
      {/* Modal */}
      <Modal topic={selectedTopic} onClose={() => setSelectedTopic(null)} />
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
    </div>
  );
};

<<<<<<< HEAD
export default SustainabilityPage;
=======
export default Sustainability;
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
