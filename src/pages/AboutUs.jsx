import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Users,
  ShieldCheck,
  ThumbsUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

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
      <div className="text-3xl font-bold text-black">{count}</div>
      <div className="text-sm text-gray-600 mt-1">{label}</div>
    </motion.div>
  );
};

const AboutUs = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const values = [
    {
      title: "Integrity",
      desc: "We conduct our business with transparency and honesty, upholding the highest ethical standards in every transaction and partnership.",
      icon: <ShieldCheck className="w-10 h-10 mb-4" />,
      color: "bg-[#1381c4] text-white",
    },
    {
      title: "Customer Centricity",
      desc: "Our customers are at the heart of everything we do. We deliver tailored chemical solutions that solve real challenges across various industrial sectors.",
      icon: <Users className="w-10 h-10 mb-4" />,
      color: "bg-[#199b9d] text-white",
    },
    {
      title: "Quality Assurance",
      desc: "Every batch is rigorously tested and validated to deliver consistency, performance, and safety that exceeds industry standards.",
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

  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="font-birdman bg-white text-black">
      {/* Top Banner */}
      <FadeInWhenVisible>
        <div className="relative h-[60vh] mt-5 lg:mt-[5.5rem] w-full">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/gourinexbanner.jpg')",
            }}
          />
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div className="px-4">
              <h1 className="text-4xl md:text-5xl uppercase font-bold text-white mb-4">
                Contact Ultima Speciality Chemicals
              </h1>
              <p className="text-xl text-white max-w-2xl mx-auto">
                Get in touch with our team for any inquiries about our specialty
                chemical solutions
              </p>
            </div>
          </div>
        </div>
      </FadeInWhenVisible>

      {/* Intro */}
      <FadeInWhenVisible delay={0.1}>
        <div className="max-w-7xl mx-auto text-center px-4 py-8">
          <p className="text-lg md:text-xl font-acumin leading-relaxed">
            At Gourinex, we pioneer{" "}
            <span className="font-bold text-[#1381c4]">
              specialty chemical solutions
            </span>{" "}
            that power industries while maintaining our commitment to{" "}
            <span className="font-bold text-[#199b9d]">sustainability</span> and{" "}
            <span className="font-bold">innovation</span>. Our foundation is
            built on values that drive every decision we make.
          </p>
        </div>
      </FadeInWhenVisible>

      {/* Mission & Vision */}
      <section className="w-full py-16 px-6 lg:px-20">
        <div className="mb-10 text-center lg:text-left">
          <p className="italic text-xl lg:text-2xl text-gray-600">
            (01 Mission & Values)
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold mt-2 text-[#1381c4]">
            Creative power for good.
          </h2>
          <hr className="mt-6 border-gray-300" />
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          <div>
            <img
              src={slides[current].img}
              alt={slides[current].title}
              className="w-full rounded-lg shadow-lg object-cover"
            />
          </div>
          <div>
            <h3 className="text-3xl lg:text-5xl uppercase font-bold mb-4 text-[#199b9d]">
              {slides[current].title}.
            </h3>
            <p className="text-lg lg:text-xl leading-relaxed text-gray-700">
              {slides[current].desc}
            </p>
          </div>
        </div>
        <div className="flex justify-end items-center gap-3 mt-6 pr-4">
          <button
            onClick={prevSlide}
            className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
          >
            <ChevronLeft className="w-5 h-5 text-[#1381c4]" />
          </button>
          <button
            onClick={nextSlide}
            className="p-2 bg-[#199b9d] rounded-full hover:bg-[#1381c4] transition text-white"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Core Values */}
      <FadeInWhenVisible>
        <div className="bg-gray-100 py-12">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-5xl uppercase font-bold text-[#1381c4] mb-10">
              Core Values
            </h2>
            <div className="max-w-4xl mx-auto text-center px-4 py-8">
              <p className="text-lg lg:text-xl text-gray-700">
                At Gourinex Industries Pvt. Ltd., our foundation is built on
                values that drive performance, guide relationships, and uphold
                responsibility — both to our customers and the world.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((val, i) => (
                <div
                  key={i}
                  className={`${val.color} rounded-lg p-6 flex flex-col items-center justify-center shadow-md`}
                >
                  {val.icon}
                  <h3 className="text-xl font-bold mb-2">{val.title}</h3>
                  <p className="text-sm text-white">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeInWhenVisible>

      {/* Why Us */}
      <FadeInWhenVisible>
        <div className="max-w-6xl mx-auto px-4 py-12">
          <h3 className="text-center text-2xl lg:text-5xl uppercase font-bold text-[#1381c4]">
            Why Gourinex?
          </h3>
          <div className="max-w-4xl mx-auto text-center px-4 py-8">
            <p className="text-lg lg:text-xl text-gray-700">
              Delivering Trust. Backed by Science. At Gourinex Industries, we go
              beyond chemistry — we build value through performance,
              partnerships, and purpose.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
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
                  <div className="bg-gray-50 border border-gray-100 text-black p-6 rounded-lg shadow-sm h-full">
                    <h4 className="font-semibold text-2xl mb-2 text-[#199b9d]">
                      {item.title}
                    </h4>
                    <p className="text-lg">{item.desc}</p>
                  </div>
                </FadeInWhenVisible>
              ))}
            </div>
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
                  <div className="bg-gray-50 border border-gray-100 text-black p-6 rounded-lg shadow-sm h-full">
                    <h4 className="font-semibold text-2xl mb-2 text-[#199b9d]">
                      {item.title}
                    </h4>
                    <p className="text-lg">{item.desc}</p>
                  </div>
                </FadeInWhenVisible>
              ))}
            </div>
          </div>
        </div>
      </FadeInWhenVisible>

      {/* Number Counters */}
      <div className="bg-gray-100 text-black py-12">
        <h3 className="text-center text-2xl lg:text-5xl uppercase font-bold text-[#1381c4] mb-8">
          The Numbers Reflect Our Purpose
        </h3>
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-y-10 text-center">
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
    </section>
  );
};

export default AboutUs;
