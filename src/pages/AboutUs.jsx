<<<<<<< HEAD
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Users,
=======
import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Users,
  Target,
  Globe,
  Award,
  Lightbulb,
  Shield,
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
  ShieldCheck,
  ThumbsUp,
  ChevronLeft,
  ChevronRight,
<<<<<<< HEAD
  Brain,
  Recycle,
  TreePine,
  Badge,
} from "lucide-react";
import { Target, Globe, Award, Lightbulb, Shield } from "lucide-react";
import {
  fadeIn,
  staggerContainer,
  textVariant,
  zoomIn,
} from "../Reactbits/motion";
import CountUp from "../components/CountUp";
import useInViewOnce from "../components/useInViewOnce";
import StatsSection from "../components/StatsSection";
const FadeInWhenVisible = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
};

const Counter = ({ end, label, delay }) => {
=======
} from "lucide-react";
import { title } from "framer-motion/client";

// Counter Component
function Counter({ end, label, delay }) {
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 1500;
      const stepTime = 20;
      const totalSteps = duration / stepTime;
      const increment = parseInt(end.replace(/\D/g, "")) / totalSteps;
      let current = start;

      const timer = setInterval(() => {
        current += increment;
        if (current >= parseInt(end.replace(/\D/g, ""))) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(Math.floor(current) + "+");
        }
      }, stepTime);
    }
  }, [inView, end]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
<<<<<<< HEAD
      <div className="text-3xl font-bold text-black">{count}</div>
      <div className="text-sm secondary-font text-gray-600 mt-1">{label}</div>
=======
      <div className="text-3xl font-semibold white-text">{count}</div>
      <div className="white-text text-sm mt-1">{label}</div>
    </motion.div>
  );
}

// Reusable Fade-In Wrapper
const FadeInWhenVisible = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
    </motion.div>
  );
};

const AboutUs = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
<<<<<<< HEAD

  const values = [
    {
      title: "Integrity",
      desc: "We conduct our business with transparency and honesty, upholding the highest ethical standards in every transaction and partnership.",
      icon: <ShieldCheck className="w-10 h-10 mb-4" />,
      color: "bg-blue-100 text-blue-800",
    },
    {
      title: "Customer Centricity",
      desc: "Our customers are at the heart of everything we do. We deliver tailored chemical solutions that solve real challenges across various industrial sectors.",
      icon: <Users className="w-10 h-10 mb-4" />,
      color: "bg-green-100 text-green-800",
    },
    {
      title: "Quality Assurance",
      desc: "Every batch is rigorously tested and validated to deliver consistency, performance, and safety that exceeds industry standards.",
      icon: <ThumbsUp className="w-10 h-10 mb-4" />,
      color: " bg-amber-100 text-amber-800 border-amber-300",
    },
  ];

  const slides = [
    {
      title: "🎯 Mission",
      desc: "To deliver next-generation specialty chemical solutions that drive industrial performance, enhance product efficiency, and support sustainable growth through innovation, R&D, and customer-centric excellence.",
      img: "https://static.vecteezy.com/system/resources/previews/010/925/477/non_2x/business-mission-mission-statement-business-goals-and-philosophy-company-vision-core-values-customer-engagement-loyalty-and-satisfaction-flat-design-modern-illustration-vector.jpg",
    },
    {
      title: "👁️ Vision",
      desc: "To be a pioneering force in the global specialty chemical industry — admired for purity, trusted for performance, and chosen for redefining innovation across vital industrial sectors.",
      img: "https://i.pinimg.com/736x/c9/8a/31/c98a31068ccfedfd837fa1cc3f310d26.jpg",
    },
  ];
  const stats = [
    {
      count: "85%",
      content:
        "of our product portfolio is designed to meet or exceed baseline sustainability benchmarks in their respective sectors — from textile auxiliaries to agrochemical surfactants.",
    },
    {
      count: "65%",
      content:
        "of our key raw materials are sourced from audited suppliers with compliance to REACH, GOTS, and/or green chemistry frameworks — ensuring responsible upstream value chains.",
    },
    {
      count: "47%",
      content:
        "of our formulations are developed with low-foam, low-VOC, and biodegradable ingredients, aligning with next-gen formulation standards for reduced environmental impact.",
    },
    {
      count: "25%",
      content:
        "of our current workforce is under the age of 30 — fostering a young, driven, and sustainability-conscious talent pipeline.",
    },
    {
      count: "3",
      content:
        "patent-pending formulations under development — focused on eco-friendly textile processing, low-carbon wetting agents, and agrochemical dispersants with better shelf stability.",
    },
    {
      count: "1",
      content:
        "central commitment: To lead with purpose, beyond compliance — delivering cleaner chemistry, innovative solutions, and trusted partnerships across industries.",
    },
    {
      count: "100%",
      content:
        "of our in-house R&D efforts are aligned with our mission to replace legacy chemistries with safer, more efficient alternatives across vital industrial sectors.",
    },
  ];

=======
  const values = [
    {
      title: "Integrity",
      desc: "We conduct our business with transparency and honesty, upholding the highest ethical standards in every transaction and partnership.",
      icon: <ShieldCheck className="w-10 h-10 mb-4" />,
      color: "bg-orange-500 text-white",
    },
    {
      title: "Customer Centricity",
      desc: "Our customers are at the heart of everything we do. We deliver tailored chemical solutions that solve real challenges across various industrial sectors.",
      icon: <Users className="w-10 h-10 mb-4" />,
      color: "bg-teal-800 text-white",
    },
    {
      title: "Quality Assurance",
      desc: "Every batch is rigorously tested and validated to deliver consistency, performance, and safety that exceeds industry standards.",
      icon: <ThumbsUp className="w-10 h-10 mb-4" />,
      color: "bg-gray-400 text-white",
    },
  ];
  const slides = [
    {
      title: "Mission",
      desc: "We believe creativity has the power to change the world. Through innovative solutions and ethical practices, we deliver exceptional results that inspire action and build lasting impact.",
      img: "/green_power.jpg",
    },
    {
      title: "Vision",
      desc: "To redefine industry standards by becoming a global leader in sustainable innovation, empowering employees, and protecting the environment for future generations.",
      img: "/green_power.jpg",
    },
  ];
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
<<<<<<< HEAD

  return (
    <section className="font-birdman w-full bg-white text-black">
      {/* Top Banner */}
      <FadeInWhenVisible>
        <section className="relative lg:h-[70vh] h-[50vh] overflow-hidden">
          <img
            src="https://cdn.britannica.com/14/190914-050-305BD63E/Dow-Chemical-plant-South-Charleston-West-Virginia.jpg"
            alt="Sustainability banner"
            className="absolute inset-0 scale-x-[-1]  mt-4 md:mt-[5rem] w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute bottom-4 left-8 lg:left-35 md:bottom-8 md:left-8 z-10 max-w-4xl">
            <motion.h2
              variants={fadeIn("up", "tween", 0.1, 0.4)}
              initial="hidden"
              animate="show"
              className="text-3xl bg-[#1381c4] px-4 pb-4 pt-5 relative text-center text-white  sm:text-4xl md:text-5xl primary-font uppercase lg:text-5xl font-bold mb- tracking-tight rounded-md"
            >
              About Us
            </motion.h2>
          </div>
        </section>
=======
  return (
    <section className="font-sans primary-bg white-text">
      {/* Top Banner */}
      <FadeInWhenVisible>
        <div className="relative w-full h-72 md:h-96 overflow-hidden">
          <img
            src="/gourinexbanner.jpg"
            alt="About Gourinex"
            className="w-full h-full object-cover"
          />
        </div>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
      </FadeInWhenVisible>

      {/* Intro */}
      <FadeInWhenVisible delay={0.1}>
<<<<<<< HEAD
        <section className="lg:mx-[5rem] 2xl:mx-[6rem] mx-auto px-4 py-12">
          <motion.div
            variants={fadeIn("up", "tween", 0.1, 0.4)}
            initial="hidden"
            animate="show"
            className="bg-white/10 text-left backdrop-blur-md rounded-2xl p-6 md:p-10  shadow-lg"
          >
            {/* Paragraph 1 */}
            <p className="text-sm secondary-font md:text-xl leading-relaxed">
              Empowering Industry Through Next-Gen Chemistry,&nbsp;
              <span className="font-bold">
                Gourinex Industries Pvt. Ltd.
              </span>{" "}
              is an innovation-led chemical manufacturer delivering
              high-performance specialty chemicals for industries that demand
              precision and purity. From textiles, agrochemicals, and detergents
              to industrial cleaning, personal care, water treatment, and
              coatings — our solutions are engineered for performance-driven
              sectors.
            </p>
            <br />
            {/* Paragraph 2 */}
            <p className="text-md secondary-font md:text-xl leading-relaxed">
              Inspired by our name{" "}
              <strong>“Gouri” (pure) + “Nex” (next)</strong>, we believe in
              creating the next generation of chemical solutions rooted in
              purity, safety, and industrial relevance. Guided by our philosophy
              of
              <span className="font-bold"> Next-Gen Purity</span>, we combine
              technical precision, scalable manufacturing, and formulation
              expertise to deliver high-purity emulsifiers, surfactants,
              chelating agents, stabilizers, and wetting systems tailored to
              specific needs.
            </p>
            <br />
            {/* Paragraph 3 */}
            <p className="text-md secondary-font md:text-xl leading-relaxed">
              Our flagship brands —{" "}
              <span className="font-bold">
                GouriNex®, Kridsol®, and Gourilox®
              </span>{" "}
              — are designed to elevate efficiency, stability, and
              sustainability across formulations, from suspension concentrates
              (SC) and emulsifiable concentrates (EC) to HLB-balanced surfactant
              blends. Backed by in-house R&D, advanced analytical capabilities,
              and compliance expertise, our mission is clear:{" "}
              <span className="font-bold">
                to empower industries with innovation-led, future-ready chemical
                solutions that transform performance and deliver measurable
                value.
              </span>
            </p>
          </motion.div>
        </section>
      </FadeInWhenVisible>

      {/* Mission & Vision */}
      <section className="page-container py-12 w-full">
        <div className="mb-9 text-center lg:text-left">
          <h2 className="text-3xl lg:text-5xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-[#1381c4] via-[#199b9d] to-[#b05bf7]">
            Creative power for good.
          </h2>
          <hr className="mt-4 border-gray-300 w-24 mx-auto lg:mx-0" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full mx-auto">
          {slides.map((slide, i) => (
            <div
              key={i}
              className="flex flex-col lg:flex-row bg-white rounded-2xl shadow-lg overflow-hidden transform transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="relative lg:w-1/2 h-64 lg:h-auto">
                <img
                  src={slide.img}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              <div className="p-8 lg:w-1/2 flex flex-col justify-center">
                <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-[#199b9d]">
                  {slide.title}
                </h3>
                <p className="text-base lg:text-lg text-gray-700 leading-relaxed">
                  {slide.desc}
                </p>
              </div>
            </div>
          ))}
=======
        <div className="mx-auto text-center px-4 lg:mx-[5rem] py-8">
          <p className="white-text text-lg lg:text-xl">
            At Gourinex, we pioneer{" "}
            <span className="font-semibold accent-text">
              specialty chemical solutions
            </span>{" "}
            that power industries while maintaining our commitment to{" "}
            <span className="font-semibold accent-text">sustainability</span>{" "}
            and <span className="font-semibold">innovation</span>. Our
            foundation is built on values that drive every decision we make.
          </p>
        </div>
      </FadeInWhenVisible>

      {/* <FadeInWhenVisible delay={0.2}>
        <h2 className="text-center text-5xl mt-2 mb-4">Vision & Mission</h2>
      </FadeInWhenVisible> */}

      {/* Mission & Vision */}
      <section className="w-full py-16 px-6 lg:px-20">
        {/* Heading */}
        <div className="mb-10 text-center lg:text-left">
          <p className="italic lg:text-2xl white-text">(01 Mission & Values)</p>
          <h2 className="text-4xl lg:text-6xl font-bold mt-2">
            Creative power for good.
          </h2>

          <hr className="mt-6 border-gray-300" />
        </div>

        {/* Slide content */}
        <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div>
            <img
              src={slides[current].img}
              alt={slides[current].title}
              className="w-full rounded-2xl shadow-lg object-cover"
            />
          </div>

          {/* Text */}
          <div>
            <h3 className="text-3xl lg:text-5xl font-semibold mb-4">
              {slides[current].title}.
            </h3>
            <p className="text-lg lg:text-xl leading-relaxed">
              {slides[current].desc}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-end items-center gap-3 mt-6 pr-4">
          <button
            onClick={prevSlide}
            className="p-2 bg-gray-300 rounded-full white-bg primary-text hover:bg-gray-400"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="p-2 white-bg primary-text rounded-full hover:bg-gray-800"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
        </div>
      </section>

      {/* Core Values */}
<<<<<<< HEAD

      <FadeInWhenVisible>
        <div className="py-12 bg-gradient-to-br from-blue-50 via-teal-50 to-pink-50">
          <div className="page-container text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl primary-font uppercase font-bold mb-6 md:mb-10 bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
              Core Values
            </h2>

            <p className="mx-auto text-base md:text-lg lg:text-xl text-gray-700 max-w-[900px] leading-relaxed mb-8">
              At Gourinex Industries Pvt. Ltd., our foundation is built on
              values that drive performance, guide relationships, and uphold
              responsibility — both to our customers and the world.
            </p>

            {/* grid: 1 col on mobile, 3 cols from md and up (tablet/laptop/desktop) */}
=======
      <FadeInWhenVisible>
        <div className="secondary-bg py-12">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold white-text mb-10">
              Core Values
            </h2>
            <FadeInWhenVisible delay={0.1}>
              <div className="mx-auto text-center px-4 lg:mx-[5rem] py-8">
                <p className="white-text text-lg lg:text-xl ">
                  At Gourinex Industries Pvt. Ltd., our foundation is built on
                  values that drive performance, guide relationships, and uphold
                  responsibility — both to our customers and the world.
                </p>
              </div>
            </FadeInWhenVisible>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((val, i) => (
                <div
                  key={i}
<<<<<<< HEAD
                  className={`rounded-lg p-2 flex flex-col items-center justify-start shadow-lg transform transition hover:scale-105 ${val.color}`}
                >
                  {/* icon wrapper — scales with breakpoints */}
                  <div className="w-14 h-14 md:w-14 md:h-14 lg:w-18 lg:h-18 flex items-center justify-center rounded-full bg-white/20 -mb-1">
                    <div className="text-[22px] md:text-[24px] mt-2 lg:text-[26px]">
                      {val.icon}
                    </div>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold mb-2 secondary-font text-black text-center">
                    {val.title}
                  </h3>

                  <p className="text-sm md:text-base text-gray-800 text-center">
                    {val.desc}
                  </p>
=======
                  className={`${val.color} rounded-lg p-8 flex flex-col items-center justify-center shadow-md`}
                >
                  {val.icon}
                  <h3 className="text-xl font-bold mb-2">{val.title}</h3>
                  <p className="text-sm">{val.desc}</p>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeInWhenVisible>

      {/* Why Us */}
<<<<<<< HEAD
      <motion.div
        variants={fadeIn("up", "spring", 0.4, 0.8)}
        className="page-container"
      >
        <h3 className="text-3xl md:mt-12 mt-4 lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-[#108bd7] to-[#199b9d]  bg-clip-text text-transparent">
          Why Choose Gourinex?
        </h3>

        <p className="text-center text-gray-700   mb-10 sm:mb-12 text-lg secondary-font">
          Delivering Trust. Backed by Science. At Gourinex Industries, we go
          beyond chemistry — we build value through performance, partnerships,
          and purpose.
        </p>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 auto-rows-[200px] gap-6">
          {[
            {
              title: "Deep Technical Expertise",
              desc: "Backed by years of experience and strong industry references in chemistry, scale-up capability, and market-ready formulations.",
              icon: "🧠",
              bg: "from-blue-100 to-blue-100",
              size: "lg:col-span-3 lg:row-span-1", // bigger block
              height: "h-[180px] lg:h-[160px] md:h-[180px] ",
            },
            {
              title: "Infrastructure",
              desc: "Modern automation systems and labs for uncompromised throughput and quality.",
              icon: "🧰",
              bg: "from-amber-100 to-amber-100",
              size: "lg:col-span-3 lg:row-span-1", // tall box
              height: "h-[180px] lg:h-[160px] md:h-[170px]",
            },
            {
              title: "Agile & Customizable",
              desc: "Quickly adapt to diverse market needs — from textile pretreatment agents to agrochemical emulsifiers.",
              icon: "🔄",
              bg: "from-teal-100 to-teal-100",
              size: "lg:col-span-3 lg:row-span-1",
              height: "h-[180px] lg:h-[160px] md:h-[170px]",
            },
            {
              title: "Responsible Manufacturing",
              desc: "Eco-friendly processes: CO₂ reduction, effluent recycling, green chemistry, ISO-compliant safety.",
              icon: "🌱",
              bg: "from-purple-100 to-purple-100",
              size: "lg:col-span-3 lg:row-span-1",
              height: "h-[180px] lg:h-[160px] md:h-[170px]",
            },

            {
              title: "Partner-Oriented",
              desc: "We believe in growing with our partners. Our commitment to service, technical support, and co-development opportunities makes us more than just a supplier — we’re your long-term ally.We believe in growing with our partners. Our commitment to service, technical support, and co-development opportunities makes us more than just a supplier ",
              icon: "🤝",
              bg: "from-red-100 to-red-100",
              size: "lg:col-span-6 md:col-span-2 ", // wide box
              height: "h-[200px] lg:h-[180px] md:h-[200px] ",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={fadeIn("up", "spring", index * 0.1, 0.8)}
              whileHover={{ scale: 1.03, rotate: 0.5 }}
              className={`relative p-3 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-gradient-to-br ${item.bg} text-white flex flex-col justify-between ${item.size} ${item.height}`}
            >
              {/* Icon & Title */}
              <div>
                <div className="flex items-center gap-1">
                  <div className="text-3xl bg-white/20 rounded-lg p-2">
                    {item.icon}
                  </div>
                  <h4 className="text-lg text-black secondary-font sm:text-lg md:text-md lg:text-xl font-bold">
                    {item.title}
                  </h4>
                </div>

                {/* Description */}
                <div className="flex flex-col justify-between h-full">
                  <p className="text-sm p-1 secondary-font text-black sm:text-base lg:text-lg leading-relaxed max-h-[7.75rem] overflow-y-auto md:max-h-none md:overflow-visible">
                    {" "}
                    {item.desc}{" "}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Number Counters */}
      <StatsSection stats={stats} />
=======
      <FadeInWhenVisible>
        <div className="max-w-6xl mx-auto px-4 py-12">
          <h3 className="text-center lg:text-5xl text-2xl font-bold">
            Why Gourinex?
          </h3>

          <div className="mx-auto text-center px-4 lg:mx-[5rem] py-8">
            <p className="white-text text-lg lg:text-xl">
              Delivering Trust. Backed by Science. At Gourinex Industries, we go
              beyond chemistry — we build value through performance,
              partnerships, and purpose.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Right column with 2 larger cards */}
            <div className="md:col-span-2 grid grid-rows-2 gap-6">
              {[
                {
                  title: "State of the Art",
                  desc: "Our plants and formulation units are equipped with modern automation systems and in-house testing labs, ensuring high throughput with uncompromised quality.",
                },
                {
                  title: "Partner-Oriented",
                  desc: "We believe in growing with our partners. Our commitment to service, technical support, and co-development opportunities makes us more than just a supplier — we’re your long-term ally.",
                },
                {
                  title: "Agile & Customizable Solutions",
                  desc: "Our modular manufacturing and robust R&D allow us to quickly adapt to diverse market needs — from textile pretreatment agents to agrochemical emulsifiers and cosmetic bases.",
                },
              ].map((item, i) => (
                <FadeInWhenVisible key={i} delay={i * 0.05}>
                  <div className="tertiary-bg border-green-100 white-text p-6 rounded-lg shadow-sm h-full">
                    <h4 className="font-semibold lg:text-2xl mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm lg:text-lg">{item.desc}</p>
                  </div>
                </FadeInWhenVisible>
              ))}
            </div>
            {/* Left column with 3 stacked cards */}
            <div className="flex flex-col gap-6 md:row-span-2">
              {[
                {
                  title: "Deep Technical",
                  desc: "Backed by years of experience and strong industry references, we bring expert process chemistry, scale-up capability, and market-relevant formulations to the table.",
                },

                {
                  title: "Responsible",
                  desc: "We operate with a long-term environmental vision, investing in eco-friendly technologies such as: Reducing CO₂ Emission, Effluent recycling, Green Chemistry, ISO-compliant practices.",
                },
              ].map((item, i) => (
                <FadeInWhenVisible key={i} delay={i * 0.05}>
                  <div className="tertiary-bg border-green-100 white-text p-6 rounded-lg shadow-sm h-full">
                    <h4 className="font-semibold lg:text-2xl mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm lg:text-lg">{item.desc}</p>
                  </div>
                </FadeInWhenVisible>
              ))}
            </div>
          </div>
        </div>
      </FadeInWhenVisible>

      {/* Number Counters */}
      <div className="secondary-bg white-text py-12">
        <h3 className="text-center lg:text-5xl text-2xl font-bold mb-8">
          The Numbers Reflect Our Purpose
        </h3>
        <div className="max-w-6xl white-text mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-y-10 text-center">
          {[
            { count: "1900+", label: "Happy Customers" },
            { count: "550+", label: "Products" },
            { count: "1900+", label: "Projects" },
            { count: "25+", label: "Years Experience" },
            { count: "50+", label: "Countries Served" },
            { count: "25+", label: "Years Working" },
            { count: "50+", label: "Countries Serve" },
          ].map((stat, i) => (
            <Counter
              key={i}
              end={stat.count}
              label={stat.label}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
    </section>
  );
};

export default AboutUs;
