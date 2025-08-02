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
  ];

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto" id="certificates">
      <h2 className="text-3xl font-bold text-center mb-8 text-blue-900">
        Certificates
      </h2>

      <div className="relative">
        {/* Scroll Buttons */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 shadow-md rounded-full hover:bg-blue-100"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 shadow-md rounded-full hover:bg-blue-100"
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
              className="flex-shrink-0 bg-white rounded-full shadow-md hover:shadow-lg transition group flex flex-col items-center justify-center p-4
              w-[150px] h-[150px] sm:w-[140px] sm:h-[140px] md:w-[160px] md:h-[160px] lg:w-[220px] lg:h-[220px]"
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-auto object-contain rounded-full mb-2 group-hover:scale-105 transition"
              />
              <h3 className="text-xs sm:text-sm font-semibold text-center text-gray-700 group-hover:text-blue-900">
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
