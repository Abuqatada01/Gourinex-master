import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const Sustainability = () => {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  const data = [
    {
      title: "Eco-Friendly Materials",
      description:
        "We promote sustainable sourcing and usage of raw materials.",
      image:
        "https://tse3.mm.bing.net/th/id/OIP.Cj4KJVdMJOdUB5nubSnSiQHaE7?pid=Api&P=0&h=180",
    },
    {
      title: "Energy Efficiency",
      description:
        "Our production lines are optimized for energy conservation and low emissions.",
      image:
        "https://tse4.mm.bing.net/th/id/OIP.2Ayncn2k7VSvl1zFhRGlXwHaE8?pid=Api&P=0&h=180",
    },
    {
      title: "Waste Management",
      description:
        "We follow strict protocols to minimize and recycle waste across our facilities.",
      image:
        "https://tse2.mm.bing.net/th/id/OIP.1zEUBvWN4vtlX8tMawq-uQHaE8?pid=Api&P=0&h=180",
    },
    {
      title: "Green Innovation",
      description:
        "We invest in green R&D to create chemical solutions for a cleaner planet.",
      image:
        "https://tse1.mm.bing.net/th/id/OIP.LfSHk2UN43MHt_FCzpYUMAHaE7?pid=Api&P=0&h=180",
    },
    {
      title: "Water Conservation",
      description:
        "Advanced processes that reduce water usage and improve water recycling.",
      image:
        "https://tse1.mm.bing.net/th/id/OIP.MFvqRswlrxhI7DWnCjV-YAHaE8?pid=Api&P=0&h=180",
    },
    {
      title: "Carbon Footprint Reduction",
      description:
        "We work on lowering emissions through efficient transport and systems.",
      image:
        "https://tse1.mm.bing.net/th/id/OIP.DmFwDKWy2sqSYJmcZxVp_gHaE7?pid=Api&P=0&h=180",
    },
  ];

  return (
    <section
      id="sustainability"
      className="w-full lg:mb-[4rem] lg:w-[90%] mx-auto mt-[-4rem] px-4 sm:px-6 py-16"
    >
      <h2 className="text-3xl font-bold text-center text-green-900 mb-10">
        Sustainability
      </h2>

      <div className="relative">
        {/* Scroll buttons */}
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
          className="flex overflow-x-auto gap-6 px-10 py-4 scrollbar-hide [&::-webkit-scrollbar]:hidden"
        >
          {data.map((item, index) => (
            <Link to="/sustainability" key={index}>
              <div className="group relative w-[250px] sm:w-[280px] md:w-[300px] bg-white shadow-lg hover:shadow-2xl transition duration-300 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
                {/* Image full bleed */}
                <div className="h-40 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col h-[180px] justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 group-hover:text-green-800 transition duration-300">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <button className="mt-2 absolute bottom-4 right-25   px-2 py-1 w-[6rem] text-sm rounded-full bg-green-900 text-white hover:bg-white hover:text-black hover:border-green-900 hover:border-2 transition duration-300 ease-in-out group-hover:scale-[1.03]">
                    Know more
                  </button>
                </div>

                {/* Subtle glow on hover */}
                <div className="absolute inset-0 pointer-events-none group-hover:shadow-[0_0_20px_4px_rgba(34,197,94,0.15)] transition duration-300 rounded-xl" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sustainability;
