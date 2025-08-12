import React, { useEffect, useId } from "react";
import { Users, Target, Globe, Award, Lightbulb, Shield } from "lucide-react";
import { motion } from "framer-motion";
import {
  fadeIn,
  staggerContainer,
  textVariant,
  zoomIn,
} from "../Reactbits/motion";

const AboutUs = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const Id = useId();
  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={staggerContainer(0.1, 0.2)}
      className="w-full flex flex-col justify-center   mx-auto lg:p-0 px-4  sm:px-6 py-16"
    >
      <div className="relative w-full  mx-auto h-full sm:h-[400px] md:h-[500px]  overflow-hidden shadow-lg mb-12">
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
            About Gourinex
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
        variants={fadeIn("up", "spring", 0.4, 0.8)}
        className=" mx-2 lg:px-[4rem] text-center mb-20"
      >
        <p className="text-xl text-gray-600 leading-relaxed">
          At Gourinex, we pioneer{" "}
          <span className="font-semibold text-green-600">
            specialty chemical solutions
          </span>{" "}
          that power industries while maintaining our commitment to{" "}
          <span className="font-semibold text-green-600">sustainability</span>{" "}
          and
          <span className="font-semibold text-amber-600"> innovation</span>. Our
          foundation is built on values that drive every decision we make.
        </p>
        <p className="text-xl mt-4 text-gray-600 leading-relaxed">
          At Gourinex, we pioneer{" "}
          <span className="font-semibold text-green-600">
            specialty chemical solutions
          </span>{" "}
          that power industries while maintaining our commitment to{" "}
          <span className="font-semibold text-green-600">sustainability</span>{" "}
          and
          <span className="font-semibold text-amber-600"> innovation</span>. Our
          foundation is built on values that drive every decision we make.
        </p>
      </motion.div>

      <div className=" lg:mx-[2.5rem] 2xl:mx-[4rem] ">
        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 px-8 mb-24">
          {/* Mission Card */}
          <motion.div
            variants={fadeIn("right", "spring", 0.2, 0.8)}
            className="relative bg-gradient-to-br from-green-50 via-white to-white p-8 rounded-2xl shadow-xl border border-green-100 hover:shadow-2xl transition-all duration-500 group overflow-hidden"
          >
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-green-200 rounded-full opacity-20 group-hover:opacity-30 transition-all duration-700"></div>
            <div className="relative z-10">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-green-100 to-green-200 p-3 rounded-lg mr-4 shadow-sm">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800">
                  Our Mission
                </h3>
              </div>
              <p className="text-gray-600">
                To be the most trusted partner in specialty chemicals by
                delivering
                <span className="font-medium text-green-600">
                  {" "}
                  exceptional quality products
                </span>{" "}
                through ethical business practices, innovative solutions, and{" "}
                <span className="font-medium text-green-600">
                  unparalleled customer care
                </span>
                that builds lasting relationships.
              </p>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            variants={fadeIn("left", "spring", 0.2, 0.8)}
            className="relative bg-gradient-to-br from-green-50 via-white to-white p-8 rounded-2xl shadow-xl border border-green-100 hover:shadow-2xl transition-all duration-500 group overflow-hidden"
          >
            <div className="absolute -left-6 -bottom-6 w-24 h-24 bg-green-200 rounded-full opacity-20 group-hover:opacity-30 transition-all duration-700"></div>
            <div className="relative z-10">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-br from-green-100 to-green-200 p-3 rounded-lg mr-4 shadow-sm">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Our Vision</h3>
              </div>
              <p className="text-gray-600">
                To{" "}
                <span className="font-medium text-green-600">
                  redefine industry standards
                </span>{" "}
                by becoming the global leader in specialty chemicals through{" "}
                <span className="font-medium text-green-600">
                  sustainable innovation
                </span>
                , employee empowerment, and{" "}
                <span className="font-medium text-green-600">
                  environmental stewardship
                </span>{" "}
                that creates value for all stakeholders.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          variants={fadeIn("up", "spring", 0.4, 0.8)}
          className="mb-24 px-8 "
        >
          <h3 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-green-600 to-green-600 bg-clip-text text-transparent">
            Our Core Values
          </h3>
          <p className="text-center text-gray-600 mb-12  mx-auto text-lg">
            <strong className="text-green-600">THRIVE </strong>
            reflects our unwavering commitment to not just survive, but to
            reflects our unwavering commitment to not just survive, but to
            reflects our unwavering commitment to not just survive, but to
            reflects our unwavering commitment to not just survive, but to
            <span className="font-medium text-green-600">
              {" "}
              flourish, adapt, and grow
            </span>
            , ensuring our enduring success and positive impact. , ensuring our
            enduring success and positive impact.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              {
                title: "Teamwork",
                icon: <Users size={28} />,
                color: "from-green-100 to-green-200",
              },
              {
                title: "Honesty",
                icon: <Shield size={28} />,
                color: "from-amber-100 to-amber-200",
              },
              {
                title: "Resilience",
                icon: <Target size={28} />,
                color: "from-red-100 to-red-200",
              },
              {
                title: "Ingenuity",
                icon: <Lightbulb size={28} />,
                color: "from-purple-100 to-purple-200",
              },
              {
                title: "Versatility",
                icon: <Globe size={28} />,
                color: "from-green-100 to-green-200",
              },
              {
                title: "Excellence",
                icon: <Award size={28} />,
                color: "from-indigo-100 to-indigo-200",
              },
            ].map((val, index) => (
              <motion.div
                key={val.title}
                variants={fadeIn("up", "spring", index * 0.1, 0.8)}
                whileHover={{ y: -10 }}
                className={`bg-gradient-to-br ${val.color} p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center`}
              >
                <div className="bg-white p-3 rounded-full mb-4 shadow-sm">
                  {val.icon}
                </div>
                <h4 className="font-bold text-gray-800">{val.title}</h4>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Us */}
        <motion.div
          variants={fadeIn("up", "spring", 0.4, 0.8)}
          className="mb-24 px-8 "
        >
          <h3 className="text-3xl font-bold text-center   mb-8 bg-gradient-to-r from-green-600 to-green-600 bg-clip-text text-transparent">
            Why Choose Gourinex?
          </h3>
          <p className="text-center text-gray-600  mx-auto mb-12 text-lg">
            We stand as more than just a chemical company. Our relentless
            pursuit of excellence, commitment to innovation, and unwavering
            dedication to client success set us apart. We stand as more than
            just a chemical company. Our relentless pursuit of excellence,
            commitment to innovation, and unwavering dedication to client
            success set us apart.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Collaborative Approach",
                desc: "We work closely with clients to tailor chemical solutions to their specific needs and goals.",
                icon: <Users className="text-green-600" size={24} />,
              },
              {
                title: "Scientific Expertise",
                desc: "Our team brings extensive experience to offer innovative, scientifically sound solutions.",
                icon: <Lightbulb className="text-green-600" size={24} />,
              },
              {
                title: "Custom Solutions",
                desc: "We deliver bespoke chemical solutions that precisely meet your technical requirements.",
                icon: <Target className="text-purple-600" size={24} />,
              },
              {
                title: "Global Perspective",
                desc: "We leverage international resources to meet your supply chain and development goals.",
                icon: <Globe className="text-amber-600" size={24} />,
              },
              {
                title: "Quality Assurance",
                desc: "We adhere to the highest standards in sourcing, production, and delivery.",
                icon: <Shield className="text-red-600" size={24} />,
              },
              {
                title: "Your Success",
                desc: "We measure our success by the value and growth we help you achieve.",
                icon: <Award className="text-indigo-600" size={24} />,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeIn("up", "spring", index * 0.1, 0.8)}
                whileHover={{ scale: 1.03 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl border border-gray-100 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-gray-100 p-2 rounded-lg mr-4">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-800">
                    {item.title}
                  </h4>
                </div>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      {/* Stats */}
      <motion.div
        variants={fadeIn("up", "spring", 0.4, 0.8)}
        className="bg-gradient-to-r lg:w-[90%] lg:mx-[4.5rem] 2xl:mx-[6rem] flex flex-col justify-center px-8 lg:mb-6 from-green-50 to-green-50 rounded-3xl p-8 md:p-12 shadow-inner"
      >
        <h3 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-green-600 to-green-600 bg-clip-text text-transparent">
          By The Numbers
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {[
            { count: "1,900+", label: "Happy Customers", delay: 0.1 },
            { count: "550+", label: "Products", delay: 0.2 },
            { count: "1,900+", label: "Projects", delay: 0.3 },
            { count: "25+", label: "Years Experience", delay: 0.4 },
            { count: "50+", label: "Countries Served", delay: 0.5 },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeIn("up", "spring", stat.delay, 0.8)}
              className="text-center flex flex-col justify-center items-center"
            >
              <motion.div
                className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-600 mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", delay: stat.delay }}
              >
                {stat.count}
              </motion.div>
              <div className="text-gray-600 text-sm md:text-md font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
};

export default AboutUs;
