import React, { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

// --- carouselData & sectionData unchanged (copy from your file) ---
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

// --- Mobile version: stacked full-width cards ---
const MobileSustainability = ({ data }) => {
  const scrollerRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    // Prevent native overscroll glow on iOS when dragging horizontally
    scroller.style.WebkitOverflowScrolling = "touch";
    scroller.style.touchAction = "pan-x";

    // Cleanup not required for inline styles, but keep consistent pattern
    return () => {};
  }, []);

  const pointerDown = (clientX) => {
    isDragging.current = true;
    startX.current = clientX;
    scrollLeftStart.current = scrollerRef.current
      ? scrollerRef.current.scrollLeft
      : 0;
    document.body.style.userSelect = "none";
  };

  const pointerMove = (clientX) => {
    if (!isDragging.current || !scrollerRef.current) return;
    const dx = clientX - startX.current;
    scrollerRef.current.scrollLeft = scrollLeftStart.current - dx;
  };

  const pointerUp = () => {
    isDragging.current = false;
    document.body.style.userSelect = "";
  };

  return (
    <section className="w-full px-4 py-8">
      <div
        ref={scrollerRef}
        className="flex flex-row gap-4 w-full overflow-x-auto snap-x snap-center scrollbar-hide"
        // Mouse (desktop) handlers
        onMouseDown={(e) => pointerDown(e.clientX)}
        onMouseMove={(e) => pointerMove(e.clientX)}
        onMouseUp={pointerUp}
        onMouseLeave={pointerUp}
        // Touch handlers
        onTouchStart={(e) => pointerDown(e.touches[0].clientX)}
        onTouchMove={(e) => pointerMove(e.touches[0].clientX)}
        onTouchEnd={pointerUp}
        style={{
          WebkitOverflowScrolling: "touch",
          scrollPaddingLeft: "16px",
        }}
      >
        {data.map((item, idx) => (
          <article
            key={idx}
            className="bg-white rounded-2xl shadow-md overflow-hidden flex-shrink-0
                       min-w-[85%] sm:min-w-[320px] max-w-[92%] snap-center"
            aria-label={item.title}
          >
            <Link to={`/sustainability#${item.link}`}>
              <div className="w-full h-44 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </Link>

            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2 break-words">
                {item.title}
              </h3>
              <p className="text-sm opacity-80 leading-relaxed">
                {item.description}
              </p>

              <div className="mt-4">
                <Link
                  to={`/sustainability#${item.link}`}
                  className="inline-flex items-center text-sm font-semibold text-[#1381c4] hover:underline"
                >
                  Read More
                  <ArrowUpRight size={18} className="ml-2 rotate-45" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

// --- Desktop carousel (keeps your original design + improved alignment) ---
const DesktopSustainability = ({
  data,
  scrollRef,
  onScrollLeft,
  onScrollRight,
}) => {
  return (
    <div className="bg-gray-100  font-sans text-gray-800">
      {/* Carousel Section */}
      <section
        id="sustainability"
        className="w-full flex flex-col justify-center items-center py-16"
      >
        <h2 className="text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-[#108bd7] to-[#199b9d]  bg-clip-text text-transparent">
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

// --- Main component: chooses mobile vs desktop ---
const Sustainability = () => {
  const scrollRef = useRef(null);
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);

  // detect mobile via matchMedia and listen to changes
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener("change", onChange);
    } else {
      // fallback for older browsers
      mq.addListener(onChange);
    }
    return () => {
      if (mq.removeEventListener) {
        mq.removeEventListener("change", onChange);
      } else {
        mq.removeListener(onChange);
      }
    };
  }, []);

  // Smooth scroll on hash change (works for both layouts)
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

  // Render mobile stacked component when isMobile true
  if (isMobile) {
    return (
      <div className="bg-gray-100 font-sans text-gray-800">
        <h2 className="text-3xl primary-font uppercase font-bold text-center my-6 bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
          Sustainability
        </h2>
        <MobileSustainability data={sectionData} />
      </div>
    );
  }

  // Desktop carousel
  return (
    <div className="bg-gray-100 font-sans text-gray-800">
      <DesktopSustainability
        data={carouselData}
        scrollRef={scrollRef}
        onScrollLeft={() => scroll("left")}
        onScrollRight={() => scroll("right")}
      />
    </div>
  );
};

export default Sustainability;
