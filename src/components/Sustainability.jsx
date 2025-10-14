<<<<<<< HEAD
import React, {
  useRef,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

/* -------------------------
   Data
   ------------------------- */
const useCarouselData = () =>
  useMemo(
    () => ({
      carouselData: [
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
      ],
    }),
    []
  );

/* -------------------------
   Heading helper
   ------------------------- */
const GradientHeading = ({ children, className = "" }) => {
  const style = {
    fontSize: "clamp(1.5rem, 4vw, 3rem)",
    backgroundImage: "linear-gradient(90deg, #108bd7 0%, #199b9d 100%)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    color: "transparent",
    WebkitTextFillColor: "transparent",
    maxWidth: "95%",
    lineHeight: 1.05,
  };
  return (
    <h2
      className={`primary-font mt-2 md:mt-5 uppercase font-bold text-center mb-4 md:mb-8 leading-tight tracking-tight ${className}`}
      style={style}
    >
      {children}
    </h2>
  );
};

/* -------------------------
   Mobile (stacked)
   ------------------------- */
const MobileSustainability = ({ data }) => {
  const scrollRef = useRef(null);
  const intervalRef = useRef(null);
  const AUTOSCROLL_MAX = 3; // threshold (change if you want)

  // visibleCount on mobile is basically 1 card — keep it explicit
  const visibleCountMobile = 1;
  const shouldAuto =
    data &&
    (data.length <= AUTOSCROLL_MAX || visibleCountMobile <= AUTOSCROLL_MAX);

  const computeStep = useCallback(() => {
    const scroller = scrollRef.current;
    if (!scroller) return 0;
    return scroller.clientWidth; // one page
  }, []);

  const startAutoScroll = useCallback(() => {
    if (!shouldAuto) return;
    if (intervalRef.current) return;
    // don't start until DOM ref available
    if (!scrollRef.current) return;

    intervalRef.current = setInterval(() => {
      const scroller = scrollRef.current;
      if (!scroller) return;
      scroller.scrollBy({ left: computeStep(), behavior: "smooth" });
      if (
        scroller.scrollLeft + scroller.clientWidth >=
        scroller.scrollWidth - 6
      ) {
        scroller.scrollTo({ left: 0, behavior: "auto" });
      }
    }, 1500);
  }, [shouldAuto, computeStep]);

  const stopAutoScroll = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    // start once mounted / whenever shouldAuto changes
    startAutoScroll();
    return stopAutoScroll;
  }, [startAutoScroll, stopAutoScroll, shouldAuto]);

  return (
    <section className="w-full px-6 py-8 relative bg-white">
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory w-full px-4"
        onMouseEnter={stopAutoScroll}
        onMouseLeave={startAutoScroll}
        onTouchStart={stopAutoScroll}
        onTouchEnd={startAutoScroll}
        aria-label="Sustainability carousel (mobile)"
      >
        {data.map((item, idx) => (
          <article
            key={idx}
            className="flex-shrink-0 w-[80%] md:w-[60%] bg-white rounded-2xl shadow-md snap-center overflow-hidden"
            aria-label={item.title}
          >
            <Link to={`/sustainability#${item.link}`}>
              <div className="h-48 overflow-hidden rounded-t-2xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Link>
            <div className="p-4">
              <h3 className="text-base font-semibold mb-2">{item.title}</h3>
              <p className="text-sm opacity-80 leading-relaxed">
                {item.description}
              </p>
              <div className="mt-3">
                <Link
                  to={`/sustainability#${item.link}`}
                  className="inline-flex items-center text-sm font-semibold text-[#1381c4] hover:underline"
                >
                  Read More
                  <ArrowUpRight size={16} className="ml-2 rotate-45" />
                </Link>
              </div>
            </div>
          </article>
        ))}
=======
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
            <Link to="/sustainability" key={index} >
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
                <div className="p-2 px-4 hover:bg-[#199b9d] transition-transform duration-500 flex flex-col justify-between h-[200px]">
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
                        className="ml-1 text-[#1381c4] rotate-45 rounded-3xl p-2 "
                      />
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
      </div>
    </section>
  );
};

<<<<<<< HEAD
/* -------------------------
   Desktop (tablet+)
   ------------------------- */
const DesktopSustainability = ({ data, scrollRef }) => {
  const containerRef = useRef(null);
  const [cardWidthPx, setCardWidthPx] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const intervalRef = useRef(null);
  const AUTOSCROLL_MAX = 3; // threshold (change if you want)

  const computeLayout = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const cw = container.clientWidth;
    const desired = cw >= 1400 ? 4 : 3; // how many cards we try to show in center area
    setVisibleCount(desired);
    const centerWidth = cw * 0.65;
    const cardW = Math.floor(centerWidth / desired);
    setCardWidthPx(cardW);
  }, []);

  useEffect(() => {
    computeLayout();
    const ro = new ResizeObserver(() => computeLayout());
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", computeLayout);
    return () => {
      try {
        ro.disconnect();
      } catch {}
      window.removeEventListener("resize", computeLayout);
    };
  }, [computeLayout]);

  const computeDistance = useCallback(() => {
    const gap = 28; // gap between cards
    return cardWidthPx ? cardWidthPx + gap : 400;
  }, [cardWidthPx]);

  // Start auto if total items <= AUTOSCROLL_MAX OR visibleCount <= AUTOSCROLL_MAX
  const shouldAuto =
    data && (data.length <= AUTOSCROLL_MAX || visibleCount <= AUTOSCROLL_MAX);

  const startAutoScroll = useCallback(() => {
    if (!shouldAuto) return;
    if (intervalRef.current) return;
    if (!scrollRef.current) return; // wait for the DOM node

    intervalRef.current = setInterval(() => {
      const scroller = scrollRef.current;
      if (!scroller) return;

      scroller.scrollBy({ left: computeDistance(), behavior: "smooth" });

      if (
        scroller.scrollLeft + scroller.clientWidth >=
        scroller.scrollWidth - 6
      ) {
        scroller.scrollTo({ left: 0, behavior: "auto" });
      }
    }, 1500);
  }, [shouldAuto, computeDistance, scrollRef]);

  const stopAutoScroll = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    startAutoScroll();
    return stopAutoScroll;
  }, [startAutoScroll, stopAutoScroll, shouldAuto, cardWidthPx]);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft")
        scroller.scrollBy({ left: -computeDistance(), behavior: "smooth" });
      if (e.key === "ArrowRight")
        scroller.scrollBy({ left: computeDistance(), behavior: "smooth" });
    };
    scroller.addEventListener("keydown", onKey);
    return () => scroller.removeEventListener("keydown", onKey);
  }, [scrollRef, computeDistance]);

  return (
    <div
      className="bg-white w-full page-container flex flex-col justify-center items-center"
      ref={containerRef}
    >
      <section
        id="sustainability"
        className="w-full flex flex-col justify-center items-center py-6"
      >
        <GradientHeading>Sustainability</GradientHeading>

        <div className="relative w-full flex justify-center items-center">
          <button
            onClick={() => {
              const scroller = scrollRef.current;
              if (!scroller) return;
              scroller.scrollBy({
                left: -computeDistance(),
                behavior: "smooth",
              });
            }}
            aria-label="Scroll left"
            className="absolute -left-14 md:-left-12 lg:left-[6%] xl:-left-14 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-[#199b9d] text-white hover:bg-white hover:text-[#199b9d] shadow-md"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={() => {
              const scroller = scrollRef.current;
              if (!scroller) return;
              scroller.scrollBy({
                left: computeDistance(),
                behavior: "smooth",
              });
            }}
            aria-label="Scroll right"
            className="absolute right-4 md:-right-12 lg:right-[6%] xl:-right-14 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-[#199b9d] text-white hover:bg-white hover:text-[#199b9d] shadow-md"
          >
            <ChevronRight size={20} />
          </button>

          <div
            ref={scrollRef}
            tabIndex={0}
            className="flex gap-6 py-4 overflow-x-auto scrollbar-hide"
            style={{
              scrollSnapType: "x mandatory",
              WebkitOverflowScrolling: "touch",
            }}
            onMouseEnter={stopAutoScroll}
            onMouseLeave={startAutoScroll}
            aria-label="Sustainability carousel (desktop)"
          >
            {data.map((item, index) => (
              <div
                key={index}
                className="group overflow-hidden h-auto flex-shrink-0 bg-white rounded-2xl shadow-md  hover:scale-105 hover:shadow-xl transition-transform duration-300 snap-start"
                style={{
                  minWidth: cardWidthPx ? `${cardWidthPx}px` : "23.33vw",
                  maxWidth: cardWidthPx ? `${cardWidthPx}px` : "23.33vw",
                  scrollSnapAlign: "center",
                }}
              >
                <Link to={`/sustainability#${item.link}`}>
                  <div style={{ height: "10rem", overflow: "hidden" }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover rounded-t-2xl"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </Link>

                <div className="px-4 flex flex-col justify-center items-start ">
                  <div>
                    <h3 className="text-base lg:text-lg font-semibold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm lg:text-base opacity-80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mb-2 relative bottom-0">
                    <Link
                      to={`/sustainability#${item.link}`}
                      className="flex items-center text-sm lg:text-base font-semibold text-[#1381c4] hover:underline"
                    >
                      Read More
                      <ArrowUpRight size={20} className="ml-2 rotate-45" />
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

/* -------------------------
   Main component
   ------------------------- */
const Sustainability = () => {
  const { carouselData } = useCarouselData();
  const scrollRef = useRef(null);
  const location = useLocation();

  // small phone breakpoint (<=480px) uses stacked mobile layout
  const [isSmallPhone, setIsSmallPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 480px)");
    const handler = (e) => setIsSmallPhone(e.matches);
    setIsSmallPhone(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
    }
    mq.addListener(handler);
    return () => mq.removeListener(handler);
  }, []);

  // smooth scroll for hash links
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location]);

  if (isSmallPhone) {
    return (
      <div className="font-sans text-gray-800">
        <GradientHeading className="mt-[2rem] my-6">
          Sustainability
        </GradientHeading>
        <MobileSustainability data={carouselData} />
      </div>
    );
  }

  return <DesktopSustainability data={carouselData} scrollRef={scrollRef} />;
};

=======
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
export default Sustainability;
