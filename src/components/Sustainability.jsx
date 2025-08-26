import React, { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

// Example data
const carouselData = [
  {
    title: "Environment",
    description: "We promote sustainable sourcing and usage of raw materials.",
    link: "environment",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.Cj4KJVdMJOdUB5nubSnSiQHaE7?pid=Api&P=0&h=180",
  },
  {
    title: "Health, Safety & Product",
    description:
      "Our production lines are optimized for energy conservation and low emissions.",
    link: "health",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.2Ayncn2k7VSvl1zFhRGlXwHaE8?pid=Api&P=0&h=180",
  },
  {
    title: "Compliance & Quality Framework",
    description:
      "We follow strict protocols to minimize and recycle waste across our facilities.",
    link: "compliance-quality-framework",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.1zEUBvWN4vtlX8tMawq-uQHaE8?pid=Api&P=0&h=180",
  },
  {
    title: "Code of Conduct & Ethics",
    description:
      "We invest in green R&D to create chemical solutions for a cleaner planet.",
    link: "code-of-conduct-ethics",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.LfSHk2UN43MHt_FCzpYUMAHaE7?pid=Api&P=0&h=180",
  },
];

const sectionData = [
  {
    id: "environment",
    title: "Environment",
    tagline: "Preserving nature through sustainable practices.",
    description:
      "At Gourinex, sustainability is at the heart of everything we do...",
  },
  {
    id: "health",
    title: "Health, Safety & Product",
    tagline: "Ensuring well-being and responsible products.",
    description: "Our commitment to health and safety extends to every part.",
  },
  {
    id: "compliance-quality-framework",
    title: "Compliance & Quality Framework",
    tagline: "Adhering to standards, regulations, and best practices.",
    description:
      "Our compliance and quality framework is the backbone of our operations.",
  },
  {
    id: "code-of-conduct-ethics",
    title: "Code of Conduct & Ethics",
    tagline: "Guiding principles for integrity and responsibility.",
    description:
      "Our Code of Conduct and Ethics provides a clear set of principles.",
  },
];

const Sustainability = () => {
  const scrollRef = useRef(null);
  const location = useLocation();

  // Smooth scroll on hash change
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location]);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans text-gray-800">
      {/* Carousel Section */}
      <section
        id="sustainability"
        className="w-full flex flex-col justify-center items-center py-16"
      >
        <h2 className="text-3xl lg:text-5xl font-bold text-center mb-10">
          Sustainability
        </h2>

        <div className="relative lg:w-[80%] flex justify-center items-center">
          <button
            onClick={() => scroll("left")}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-[#199b9d] text-white hover:bg-white hover:text-[#199b9d]"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-[#199b9d] text-white hover:bg-white hover:text-[#199b9d]"
          >
            <ChevronRight size={24} />
          </button>

          <div
            ref={scrollRef}
            className="flex overflow-x-auto gap-6 px-10 py-4 scrollbar-hide [&::-webkit-scrollbar]:hidden"
          >
            {carouselData.map((item, index) => (
              <Link to={`/sustainability#${item.link}`} key={index}>
                <div className="group w-[280px] md:w-[300px] bg-white rounded-2xl shadow-md overflow-hidden flex-shrink-0 hover:scale-105 hover:shadow-xl transition-transform duration-300">
                  <div className="h-48 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500"
                    />
                  </div>

                  <div className="p-4 flex flex-col justify-between h-[200px]">
                    <div>
                      <h3 className="text-lg lg:text-2xl font-semibold mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm lg:text-lg opacity-80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-4">
                      <button className="flex items-center text-sm lg:text-lg underline font-semibold hover:underline">
                        Read More
                        <ArrowUpRight
                          size={24}
                          className="ml-2 rotate-45 text-[#1381c4]"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sustainability;
