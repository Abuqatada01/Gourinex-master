import React, { useEffect } from "react";
import { Users, Target, Globe, Award, Lightbulb, Shield } from "lucide-react";

const AboutUs = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <section className="font-sans text-gray-800">
      {/* Top Banner */}
      <div className="relative w-full h-72 md:h-96 overflow-hidden">
        <img
          src="/gourinexbanner.jpg"
          alt="About Gourinex"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Intro */}
      <div className=" mx-auto text-center px-4 lg:mx-[5rem] py-8">
        <p className="text-gray-600 text-lg">
          At Gourinex, we pioneer{" "}
          <span className="font-semibold text-green-900">
            specialty chemical solutions
          </span>{" "}
          that power industries while maintaining our commitment to{" "}
          <span className="font-semibold text-green-900">sustainability</span>{" "}
          and
          <span className="font-semibold 0"> innovation</span>. Our foundation
          is built on values that drive every decision we make.
        </p>
      </div>

      <h2 className="text-center text-5xl mt-2 mb-4 ">Vision & Mission</h2>
      {/* Mission & Vision */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 px-4 py-12">
        {/* Mission */}
        <div className="bg-[#F5F8F6] rounded-2xl p-8 relative">
          {/* Icon */}
          <div className="absolute -top-5 left-6 bg-white p-3 rounded-full shadow-md">
            <Target size={20} className="text-green-900" />
          </div>
          <h3 className="text-xl lg:text-4xl font-normal text-green-900 mb-2">
            Mission
          </h3>
          <p className="text-gray-600 text-sm lg:text-xl leading-relaxed">
            To be the most trusted partner in specialty chemicals by delivering{" "}
            <span className="font-medium text-green-900">
              exceptional quality products
            </span>{" "}
            through ethical business practices, innovative solutions, and{" "}
            <span className="font-medium text-green-900">
              unparalleled customer care
            </span>
            .
          </p>
        </div>

        {/* Vision */}
        <div className="bg-[#F5F8F6] rounded-2xl p-8 relative">
          {/* Icon */}
          <div className="absolute -top-5 left-6 bg-white p-3 rounded-full shadow-md">
            <Globe size={20} className="text-green-900" />
          </div>
          <h3 className="text-xl lg:text-4xl font-normal text-green-900 mb-2">
            Vision
          </h3>
          <p className="text-gray-600 lg:text-xl text-sm leading-relaxed">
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
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-center mb-8 text-gray-700">
            <strong className="text-green-900">THRIVE</strong> we believe in
            unwavering commitment to our robust, adept, and ever-growing,
            ever-evolving successful and consistent goals.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 text-center">
            {[
              { letter: "T", title: "Teamwork", icon: <Users /> },
              { letter: "H", title: "Honesty", icon: <Shield /> },
              { letter: "R", title: "Reliance", icon: <Target /> },
              { letter: "I", title: "Integrity", icon: <Lightbulb /> },
              { letter: "V", title: "Versatility", icon: <Globe /> },
              { letter: "E", title: "Excellence", icon: <Award /> },
            ].map((val) => (
              <div
                key={val.letter}
                className="flex flex-col items-center bg-[#F5F8F6] p-4 rounded-lg shadow-sm"
              >
                <div className="text-green-900 text-3xl font-bold mb-2">
                  {val.letter}
                </div>
                <div className="text-gray-700 font-semibold">{val.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Us */}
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
          ].map((item) => (
            <div
              key={item.title}
              className="bg-[#F5F8F6] border text-green-900 p-6 rounded-lg shadow-sm"
            >
              <h4 className="font-bold mb-2">{item.title}</h4>
              <p className="text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Number Counters */}
      <div className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-y-10 text-center">
          {[
            { count: "1,900+", label: "Happy Customers" },
            { count: "550+", label: "Products" },
            { count: "1,900+", label: "Projects" },
            { count: "25+", label: "Years Experience" },
            { count: "50+", label: "Countries Served" },
            { count: "25+", label: "Years Working" },
            { count: "50+", label: "Countries Serve" },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-3xl font-semibold text-green-900">
                {stat.count}
              </div>
              <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
