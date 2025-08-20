import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Users,
  Target,
  Globe,
  Award,
  Lightbulb,
  Shield,
  ShieldCheck,
  ThumbsUp,
} from "lucide-react";

// Counter Component
function Counter({ end, label, delay }) {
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
      <div className="text-3xl font-semibold text-green-900">{count}</div>
      <div className="text-gray-500 text-sm mt-1">{label}</div>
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
  return (
    <section className="font-sans text-gray-800">
      {/* Top Banner */}
      <FadeInWhenVisible>
        <div className="relative w-full h-72 md:h-96 overflow-hidden">
          <img
            src="/gourinexbanner.jpg"
            alt="About Gourinex"
            className="w-full h-full object-cover"
          />
        </div>
      </FadeInWhenVisible>

      {/* Intro */}
      <FadeInWhenVisible delay={0.1}>
        <div className="mx-auto text-center px-4 lg:mx-[5rem] py-8">
          <p className="text-gray-600 text-lg">
            At Gourinex, we pioneer{" "}
            <span className="font-semibold text-green-900">
              specialty chemical solutions
            </span>{" "}
            that power industries while maintaining our commitment to{" "}
            <span className="font-semibold text-green-900">sustainability</span>{" "}
            and <span className="font-semibold">innovation</span>. Our
            foundation is built on values that drive every decision we make.
          </p>
        </div>
      </FadeInWhenVisible>

      <FadeInWhenVisible delay={0.2}>
        <h2 className="text-center text-5xl mt-2 mb-4">Vision & Mission</h2>
      </FadeInWhenVisible>

      {/* Mission & Vision */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 px-4 py-12">
        {[
          {
            icon: <Target size={20} className="text-green-900" />,
            title: "Mission",
            desc: (
              <>
                To be the most trusted partner in specialty chemicals by
                delivering{" "}
                <span className="font-medium text-green-900">
                  exceptional quality products
                </span>{" "}
                through ethical business practices, innovative solutions, and{" "}
                <span className="font-medium text-green-900">
                  unparalleled customer care
                </span>
                .
              </>
            ),
          },
          {
            icon: <Globe size={20} className="text-green-900" />,
            title: "Vision",
            desc: (
              <>
                To{" "}
                <span className="font-medium text-green-900">
                  redefine industry standards
                </span>{" "}
                by becoming the global leader in specialty chemicals through{" "}
                <span className="font-medium text-green-900">
                  sustainable innovation
                </span>
                , employee empowerment, and{" "}
                <span className="font-medium text-green-900">
                  environmental stewardship
                </span>
                .
              </>
            ),
          },
        ].map((item, i) => (
          <FadeInWhenVisible key={i} delay={i * 0.1}>
            <div className="bg-[#F5F8F6] rounded-2xl p-8 relative">
              <div className="absolute -top-5 left-6 bg-white p-3 rounded-full shadow-md">
                {item.icon}
              </div>
              <h3 className="text-xl lg:text-4xl font-normal text-green-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm lg:text-xl leading-relaxed">
                {item.desc}
              </p>
            </div>
          </FadeInWhenVisible>
        ))}
      </div>

      {/* Core Values */}
      <FadeInWhenVisible>
        <div className="bg-gray-50 py-12">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-10">
              core Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((val, i) => (
                <div
                  key={i}
                  className={`${val.color} rounded-lg p-8 flex flex-col items-center justify-center shadow-md`}
                >
                  {val.icon}
                  <h3 className="text-xl font-bold mb-2">{val.title}</h3>
                  <p className="text-sm">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeInWhenVisible>

      {/* Why Us */}
      <FadeInWhenVisible>
        <div className="max-w-6xl mx-auto px-4 py-12">
          <h3 className="text-center text-2xl font-bold mb-8">Why Us?</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Collaborative Approach",
                desc: "We work hand-in-hand with our clients to co-create solutions tailored to your needs.",
              },
              {
                title: "Expertise Matters",
                desc: "With seasoned experts, we dissect complex challenges and provide informed recommendations.",
              },
              {
                title: "Custom Solutions",
                desc: "We understand one size doesn’t fit all and deliver optimized solutions.",
              },
              {
                title: "Global Impact",
                desc: "Our network enables meaningful impact on industries and communities worldwide.",
              },
              {
                title: "Unwavering Quality",
                desc: "We ensure products consistently meet or exceed expectations.",
              },
              {
                title: "Your Success",
                desc: "Our mission is to help you thrive in your endeavors.",
              },
            ].map((item, i) => (
              <FadeInWhenVisible key={i} delay={i * 0.05}>
                <div className="bg-[#F5F8F6] border-green-100 text-green-900 p-6 rounded-lg shadow-sm">
                  <h4 className="font-semibold lg:text-2xl mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm lg:text-lg">{item.desc}</p>
                </div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </FadeInWhenVisible>

      {/* Number Counters */}
      <div className="bg-white py-12">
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
