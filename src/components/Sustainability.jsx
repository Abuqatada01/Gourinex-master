import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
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
        "https://tse4.mm.bing.net/th/id/OIP.2Ayncn2k7VSvl1zFhRGlXwHaE8?pid=Api&P=0&h=180",
    },
    {
      title: "Carbon Footprint ",
      description:
        "We work on lowering emissions through efficient transport and systems.",
      image:
        "https://tse3.mm.bing.net/th/id/OIP.Cj4KJVdMJOdUB5nubSnSiQHaE7?pid=Api&P=0&h=180",
    },
  ];

  return (
    <section
      id="sustainability"
      className="w-full flex flex-col primary-bg justify-center items-center mt-[-4rem] lg:mt-0 sm:px-6 py-16"
    >
      <h2 className="text-3xl lg:text-5xl font-bold text-center white-text mb-10">
        Sustainability
      </h2>

      <div className="relative lg:w-[80%] lg:mx-[4rem] lg:mr-[7rem] flex justify-center items-center ">
        {/* Scroll buttons */}
        <button
          onClick={() => scroll("left")}
          className="absolute hover:text-[#199b9d] text-white left-6 top-1/2 -translate-y-1/2 z-10  p-2 shadow-md rounded-full  hover:bg-white bg-[#199b9d]  "
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute hover:text-[#199b9d] text-white right-6 top-1/2  z-20  p-2 shadow-md rounded-full hover:bg-white bg-[#199b9d] "
        >
          <ChevronRight size={24} />
        </button>

        {/* Scrollable Cards */}
        <div
          ref={scrollRef}
          className="flex justify-center lg:w-[87%] items-center overflow-x-auto gap-6 px-10 py-4 scrollbar-hide [&::-webkit-scrollbar]:hidden"
        >
          {data.map((item, index) => (
            <Link to="/sustainability" key={index}>
              <div className="group w-[280px] border border-[#ffffff64] transition-transform   hover:scale-105 md:w-[300px] primary-bg white-text rounded-2xl shadow-md overflow-hidden flex-shrink-0 hover:shadow-xl  duration-300 ">
                {/* Image */}
                <div className="h-50 w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 "
                  />
                </div>

                {/* Content */}
                <div className="p-2 px-4 hover:bg-[#199b9d] hover:text-white transition-transform duration-500 flex flex-col justify-between h-[200px]">
                  <div>
                    <h3 className="text-lg lg:text-2xl font-semibold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm lg:text-lg opacity-80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Button */}
                  <div className="mt-4 mb-4 ">
                    <button className="flex items-center  text-sm lg:text-lg underline font-semibold hover:underline">
                      Read More
                      <ArrowUpRight
                        size={40}
                        className="ml-1 text-[#1381c4] hover:text-white rotate-45 rounded-3xl p-2 "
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
  );
};

export default Sustainability;
