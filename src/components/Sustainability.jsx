import React, { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

// Example data
const carouselData = [
  {
    title: "🌡️ Climate Action & Energy Management",
    description:
      "Committed to reducing our carbon footprint through smart process design, boiler optimization, and renewable energy integration.",
    link: "environment",
    image:
      "https://sustain.ubc.ca/sites/default/files/styles/800x448_2x/public/gallery/CAP2030-9.png?itok=VhEKEk3n",
  },
  {
    title: "♻️ Emission Footprint (Air Monitoring)",
    description:
      "Advanced stack monitoring systems track and reduce air pollutants from process emissions.",
    link: "environment",
    image:
      "http://www.ecomatcher.com/wp-content/uploads/2019/11/CarbonFootprint.jpg",
  },
  {
    title: "💧 Waste & Water Management",
    description:
      "Closed-loop water recycling and zero-liquid discharge systems ensure minimal environmental discharge.",
    link: "environment",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.5L2iTUdhral6uXjdon5sewHaEF?pid=Api&P=0&h=180",
  },
  {
    title: "🛡️ EHS – Environment, Health & Safety",
    description:
      "We invest in green R&D to create chemical solutions for a cleaner planet.",
    link: "health",
    image:
      "https://www.airpf.com/wp-content/uploads/2022/10/EHS-RPF-blog-photo.1912181617550.jpg",
  },

  {
    title: "🧑‍🤝‍🧑 Social Commitment & Inclusion",
    description:
      "We empower communities by offering local employment, skills training, education outreach, and gender-inclusive hiring practices.",
    link: "compliance-quality-framework",
    image:
      "https://static.vecteezy.com/system/resources/thumbnails/046/961/407/small_2x/diversity-equity-and-inclusion-concept-deib-colorful-silhouettes-representing-inclusion-and-diversity-photo.jpg",
  },
];

const sectionData = [
  {
    title: "🌡️ Climate Action & Energy Management",
    description:
      "Committed to reducing our carbon footprint through smart process design, boiler optimization, and renewable energy integration.",
    link: "environment",
    image:
      "https://sustain.ubc.ca/sites/default/files/styles/800x448_2x/public/gallery/CAP2030-9.png?itok=VhEKEk3n",
  },
  {
    title: "♻️ Emission Footprint (Air Monitoring)",
    description:
      "Advanced stack monitoring systems track and reduce air pollutants from process emissions.",
    link: "health",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.2Ayncn2k7VSvl1zFhRGlXwHaE8?pid=Api&P=0&h=180",
  },
  {
    title: "💧 Waste & Water Management",
    description:
      "Closed-loop water recycling and zero-liquid discharge systems ensure minimal environmental discharge.",
    link: "compliance-quality-framework",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.1zEUBvWN4vtlX8tMawq-uQHaE8?pid=Api&P=0&h=180",
  },
  {
    title: "🛡️ EHS – Environment, Health & Safety",
    description:
      "We invest in green R&D to create chemical solutions for a cleaner planet.",
    link: "HEALTH, SAFETY & PRODUCT STEWARDSHIP",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.LfSHk2UN43MHt_FCzpYUMAHaE7?pid=Api&P=0&h=180",
  },

  {
    title: "🧑‍🤝‍🧑 Social Commitment & Inclusion",
    description:
      "We empower communities by offering local employment, skills training, education outreach, and gender-inclusive hiring practices.",
    link: "code-of-conduct-ethics",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.LfSHk2UN43MHt_FCzpYUMAHaE7?pid=Api&P=0&h=180",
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
    <div className="bg-gray-100  font-sans text-gray-800">
      {/* Carousel Section */}
      <section
        id="sustainability"
        className="w-full flex flex-col justify-center items-center py-16"
      >
        <h2 className="text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-blue-600 via-teal-500 to-purple-600 bg-clip-text text-transparent">
          Sustainability
        </h2>

        <div className="relative lg:w-[80%] flex justify-center items-center">
          <button
            onClick={() => scroll("left")}
            className="absolute left-6 top-1/2 lg:-left-13 -translate-y-1/2 z-10 p-2 rounded-full bg-[#199b9d] text-white hover:bg-white hover:text-[#199b9d]"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute right-6 top-1/2 lg:-right-13 -translate-y-1/2 z-10 p-2 rounded-full bg-[#199b9d] text-white hover:bg-white hover:text-[#199b9d]"
          >
            <ChevronRight size={24} />
          </button>

          <div
            ref={scrollRef}
            className="flex overflow-x-auto gap-6 px-4 sm:px-6 lg:px-8 py-4 
             scrollbar-hide [&::-webkit-scrollbar]:hidden 
             snap-x snap-mandatory"
          >
            {carouselData.map((item, index) => (
              <div
                key={index}
                className="group w-[260px] lg:w-[18rem] sm:w-[280px] md:w-[300px] 
                 bg-white rounded-2xl shadow-md overflow-hidden 
                 flex-shrink-0 hover:scale-105 hover:shadow-xl 
                 transition-transform duration-300 
                 snap-start"
              >
                <Link to={`/sustainability#${item.link}`}>
                  <div className="h-40 sm:h-44 md:h-48 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500"
                    />
                  </div>
                </Link>

                <div className="p-4 flex flex-col justify-between h-[220px]">
                  <div>
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-2 break-words">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base opacity-80 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4">
                    <Link
                      to={`/sustainability#${item.link}`}
                      className="flex items-center text-xs sm:text-sm md:text-base font-semibold text-[#1381c4] hover:underline"
                    >
                      Read More
                      <ArrowUpRight
                        size={20}
                        className="ml-1 md:ml-2 rotate-45"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sustainability;
