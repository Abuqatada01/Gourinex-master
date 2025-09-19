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
      className={`primary-font uppercase font-bold text-center mb-6 md:mb-10 leading-tight tracking-tight ${className}`}
      style={style}
    >
      {children}
    </h2>
  );
};

/* -------------------------
   Mobile stacked (<=480px)
   ------------------------- */
const MobileSustainability = ({ data }) => {
  const scrollerRef = useRef(null);
  const pointerState = useRef({ active: false, startX: 0, scrollLeft: 0 });

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.style.WebkitOverflowScrolling = "touch";
    scroller.style.touchAction = "pan-x";

    const down = (e) => {
      pointerState.current.active = true;
      pointerState.current.startX = e.clientX;
      pointerState.current.scrollLeft = scroller.scrollLeft;
      document.body.style.userSelect = "none";
      try {
        scroller.setPointerCapture(e.pointerId);
      } catch {}
    };
    const move = (e) => {
      if (!pointerState.current.active) return;
      const dx = e.clientX - pointerState.current.startX;
      scroller.scrollLeft = pointerState.current.scrollLeft - dx;
    };
    const up = (e) => {
      pointerState.current.active = false;
      document.body.style.userSelect = "";
      try {
        scroller.releasePointerCapture(e.pointerId);
      } catch {}
    };

    scroller.addEventListener("pointerdown", down);
    scroller.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      scroller.removeEventListener("pointerdown", down);
      scroller.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  const scrollByCard = (dir) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelector(".snap-center");
    const gap = 16;
    const distance = card
      ? card.clientWidth + gap
      : scroller.clientWidth * 0.95;
    scroller.scrollBy({
      left: dir === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full px-6 py-8 relative">
      <button
        type="button"
        aria-label="Previous"
        onClick={() => scrollByCard("left")}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-[#199b9d]/90 text-white shadow-md"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        aria-label="Next"
        onClick={() => scrollByCard("right")}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-[#199b9d]/90 text-white shadow-md"
      >
        <ChevronRight size={20} />
      </button>

      <div
        ref={scrollerRef}
        className="flex gap-16 w-full shadow-lg overflow-x-auto scrollbar-hide"
        style={{
          paddingLeft: "15vw",
          paddingRight: "15vw",
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {data.map((item, idx) => (
          <article
            key={idx}
            className=" rounded-2xl shadow-md overflow-hidden flex-shrink-0 snap-center"
            aria-label={item.title}
            style={{ maxWidth: "100%", boxSizing: "border-box" }}
          >
            <Link to={`/sustainability#${item.link}`}>
              <div
                style={{ width: "100%", height: "11rem", overflow: "hidden" }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                  loading="lazy"
                  decoding="async"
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

/* -------------------------
   Desktop carousel (tablet+)
   - shows 3 cards for <= 1399px
   - shows 4 cards for >= 1400px
   - center area uses 15% left + 15% right whitespace
   ------------------------- */
const DesktopSustainability = ({ data, scrollRef }) => {
  const containerRef = useRef(null);
  const [cardWidthPx, setCardWidthPx] = useState(0);
  const [cardsCount, setCardsCount] = useState(3);

  // compute card width and desired number of cards based on container width
  const computeLayout = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const cw = container.clientWidth;
    // decide cardsCount: 4 on wide desktop, 3 on tablet/laptop
    const desired = cw >= 1400 ? 4 : 3;
    setCardsCount(desired);
    const centerWidth = cw * 0.65; // 70% center to keep 15% left + 15% right
    const cardW = Math.floor(centerWidth / desired);
    setCardWidthPx(cardW);
  }, []);

  useEffect(() => {
    computeLayout();
    const ro = new ResizeObserver(() => computeLayout());
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", computeLayout);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", computeLayout);
    };
  }, [computeLayout]);

  // distance = card width + gap
  const computeDistance = useCallback(() => {
    const gap = 28; // tailwind gap-6
    return cardWidthPx ? cardWidthPx + gap : 400;
  }, [cardWidthPx]);

  const handleLeft = useCallback(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    scroller.scrollBy({ left: -computeDistance(), behavior: "smooth" });
  }, [scrollRef, computeDistance]);

  const handleRight = useCallback(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    scroller.scrollBy({ left: computeDistance(), behavior: "smooth" });
  }, [scrollRef, computeDistance]);

  // keyboard accessibility
  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") handleLeft();
      if (e.key === "ArrowRight") handleRight();
    };
    scroller.addEventListener("keydown", onKey);
    return () => scroller.removeEventListener("keydown", onKey);
  }, [scrollRef, handleLeft, handleRight]);

  return (
    <div
      className="bg-white w-full page-container flex flex-col justify-center items-center   font-sans text-gray-800"
      ref={containerRef}
    >
      <section
        id="sustainability"
        className="w-full bg-white flex flex-col justify-center items-center py-16"
      >
        <GradientHeading>Sustainability</GradientHeading>

        <div className="relative bg-white w-full flex justify-center items-center">
          <button
            type="button"
            onClick={handleLeft}
            aria-label="Scroll left"
            className="absolute -left-14 md:-left-12 lg:left-[6%] xl:-left-14 top-1/2 -translate-y-1/2 z-10 p-3  rounded-full bg-[#199b9d] text-white hover:bg-white hover:text-[#199b9d] shadow-md"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={handleRight}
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
              // paddingLeft: "5vw",
              // paddingRight: "5vw",
              scrollPaddingLeft: "5vw",
              scrollPaddingRight: "5vw",
              scrollSnapType: "x mandatory",
              WebkitOverflowScrolling: "touch",
            }}
            aria-label="Sustainability carousel"
          >
            {data.map((item, index) => (
              <div
                key={index}
                className="group flex-shrink-0 bg-white rounded-2xl md:mr-4  shadow-md overflow-visible hover:scale-105 hover:shadow-xl transition-transform duration-300 snap-start"
                style={{
                  minWidth: cardWidthPx ? `${cardWidthPx}px` : "23.33vw",
                  maxWidth: cardWidthPx ? `${cardWidthPx}px` : "23.33vw",
                  boxSizing: "border-box",
                  scrollSnapAlign: "center",
                }}
              >
                <Link to={`/sustainability#${item.link}`}>
                  <div
                    className="w-full"
                    style={{ height: "12rem", overflow: "hidden" }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover rounded-t-2xl transition-transform duration-500"
                      style={{ display: "block" }}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </Link>

                <div className="p-4 flex flex-col justify-between h-[220px]">
                  <div>
                    <h3 className="text-base md:text-md lg:text-lg font-semibold mb-2 break-words">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm lg:text-base opacity-80 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4">
                    <Link
                      to={`/sustainability#${item.link}`}
                      className="flex items-center text-xs md:text-sm lg:text-base font-semibold text-[#1381c4] hover:underline"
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

export default Sustainability;
