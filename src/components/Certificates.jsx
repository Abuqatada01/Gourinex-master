import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Certificates = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const certificates = [
    {
      title: "ISO 9001:2015",
      image:
        "https://framerusercontent.com/images/lxW9DDbhqUGGCCNK26yVzS3Mbg.svg",
    },
    {
      title: "Quality Assurance",
      image:
        "https://framerusercontent.com/images/SdvDNIau7J6AKbLda2fuHYFBlWA.svg",
    },
    {
      title: "Environmental Compliance",
      image:
        "https://framerusercontent.com/images/lxW9DDbhqUGGCCNK26yVzS3Mbg.svg",
    },
    {
      title: "Safety Certification",
      image:
        "https://framerusercontent.com/images/92NhjrWa1rwyYyXyb6XSz8RrhKI.svg",
    },
    {
      title: "Innovation Award",
      image:
        "https://framerusercontent.com/images/wuIvDlfUmGT6cF04yxDKivCTT9M.svg",
    },
    {
      title: "ISO 9001:2015",
      image:
        "https://framerusercontent.com/images/lxW9DDbhqUGGCCNK26yVzS3Mbg.svg",
    },
    {
      title: "Quality Assurance",
      image:
        "https://framerusercontent.com/images/SdvDNIau7J6AKbLda2fuHYFBlWA.svg",
    },
    {
      title: "Environmental Compliance",
      image:
        "https://framerusercontent.com/images/lxW9DDbhqUGGCCNK26yVzS3Mbg.svg",
    },
    {
      title: "Safety Certification",
      image:
        "https://framerusercontent.com/images/92NhjrWa1rwyYyXyb6XSz8RrhKI.svg",
    },
    {
      title: "Innovation Award",
      image:
        "https://framerusercontent.com/images/wuIvDlfUmGT6cF04yxDKivCTT9M.svg",
    },
  ];

  return (
    <section
      className="w-full lg:w-[85%] mx-auto mt-[-3rem] px-4 sm:px-6 py-16"
      id="certificates"
    >
      <h2 className="text-3xl font-bold text-center mb-8 text-green-900">
        Certificates
      </h2>

      <div className="relative">
        {/* Scroll Buttons */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 shadow-md rounded-full hover:bg-green-100"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 shadow-md rounded-full hover:bg-green-100"
        >
          <ChevronRight size={24} />
        </button>

        {/* Scrollable Cards */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto space-x-6 px-10 py-4 scrollbar-hide [&::-webkit-scrollbar]:hidden"
        >
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="md:flex-shrink-0 bg-white rounded-lg hover:shadow-md transition group flex flex-col items-center justify-center p-2
  w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] md:w-[140px] md:h-[140px]"
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 object-contain mb-1 group-hover:scale-105 transition"
              />
              <h3 className="text-[10px] sm:text-xs text-center text-gray-700 group-hover:text-green-900 font-medium">
                {cert.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
