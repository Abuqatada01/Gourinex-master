import React, { useState, useMemo, lazy } from "react";
import { Link } from "react-router-dom";
import { useInView } from "react-intersection-observer";

// Lazy load icons
const ShirtIcon = lazy(() =>
  import("lucide-react").then((m) => ({ default: m.ShirtIcon }))
);
const BrushCleaning = lazy(() =>
  import("lucide-react").then((m) => ({ default: m.BrushCleaning }))
);
const TreePalm = lazy(() =>
  import("lucide-react").then((m) => ({ default: m.TreePalm }))
);
const BrushIcon = lazy(() =>
  import("lucide-react").then((m) => ({ default: m.BrushIcon }))
);
const School2Icon = lazy(() =>
  import("lucide-react").then((m) => ({ default: m.School2Icon }))
);
const PaintBucket = lazy(() =>
  import("lucide-react").then((m) => ({ default: m.PaintBucket }))
);
const GlassWaterIcon = lazy(() =>
  import("lucide-react").then((m) => ({ default: m.GlassWaterIcon }))
);
const CarFront = lazy(() =>
  import("lucide-react").then((m) => ({ default: m.CarFront }))
);
const Box = lazy(() =>
  import("lucide-react").then((m) => ({ default: m.Box }))
);

const IndustryCard = React.memo(
  ({
    icon: Icon,
    title,
    description,
    keyProducts,
    img,
    iconColor = "white",
  }) => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
    const [imageLoaded, setImageLoaded] = useState(false);

    React.useEffect(() => {
      if (!img) return;
      const preload = new Image();
      preload.src = img;
      preload.onload = () => setImageLoaded(true);
    }, [img]);

    return (
      <div
        ref={ref}
        className="relative w-full h-[8rem] md:h-[13rem] lg:h-[18rem] rounded-2xl overflow-hidden shadow-md hover:shadow-lg 
                 transition flex items-center justify-center text-center group"
      >
        <Link
          to={`/industry/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
          className="block w-full h-full"
        >
          {/* Background Image */}
          {img && (
            <div
              className="absolute inset-0 bg-cover bg-center filter blur-[3px] scale-110"
              style={{ backgroundImage: `url(${img})` }}
            />
          )}
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Default Content */}
          <div className="relative z-10 p-2 flex flex-col items-center mt-4 lg:mt-8 md:mt-4 justify-center gap-2 md:gap-1 transition-opacity duration-300 group-hover:opacity-0">
            {Icon && (
              <div className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16 p-2 border border-white flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <Icon
                  className="w-5 h-5 md:w-6 md:h-6 lg:w-10 lg:h-10"
                  stroke="none"
                  fill={iconColor}
                />
              </div>
            )}

            <h3 className="text-sm ms:text-[15px] md:text-[15px] lg:text-xl font-bold text-white drop-shadow-lg">
              {title}
            </h3>

            {/* ✅ Always hidden on small devices, shows on hover */}
            <p
              className="opacity-0 md:opacity-100 group-hover:opacity-100 text-xs md:text-sm lg:text-base font-normal text-white/90 drop-shadow 
             line-clamp-3 md:line-clamp-3 lg:line-clamp-4 overflow-hidden 
             transition-all duration-300"
            >
              {description}
            </p>
          </div>

          {/* Hover Content */}
          <div
            className="absolute inset-0 flex items-center justify-center bg-[#1381c4] text-white px-4 md:px-2
  opacity-0 transition-opacity duration-300 md:group-hover:opacity-100"
          >
            <ul className="list-disc grid grid-cols-1 lg:grid-cols-2 gap-x-4 gap-y-2 justify-items-start p-4 m-0">
              {keyProducts.split("|").map((product, idx) => (
                <li
                  key={idx}
                  className="text-[10px] md:text-sm lg:text-md max-w-[180px] m-0 lg:m-2"
                >
                  {product.trim()}
                </li>
              ))}
            </ul>
          </div>
        </Link>
      </div>
    );
  }
);

IndustryCard.displayName = "IndustryCard";

// Memoized Industries component
const Industries = React.memo(() => {
  const industries = useMemo(
    () => [
      {
        icon: ShirtIcon,
        title: "Textile, Pretreatment & Finishing",
        description:
          "Our specialty textile auxiliaries enhance fiber performance, color depth, and processing stability during pre-treatment, dyeing, and finishing. Formulated for cotton, rayon, polyester, and blends.",

        img: "https://i.pinimg.com/736x/b8/94/72/b894726ab1f34c192b3e279c194e7650.jpg",
        iconColor: "red",
        keyProducts:
          "GauriNex CHEL-IR | GauriNex PSTAB | GauriNex VS | GauriNex AJG | GauriNex ORF ",
        // | Kridsol VAL | Kridsol Quest  | Kridsol PSCA
      },
      {
        icon: BrushCleaning,
        title: "Detergent & Cleaning Chemicals",
        description:
          "Designed for home care, institutional, and industrial cleaning, our surfactants and wetting agents improve foam control, soil removal, and formulation performance in liquid and powder detergents.",
        img: "/industrycard1.jpg",
        iconColor: "#4ebad4",
        keyProducts:
          "Kridsol Wet 235 | Kridsol Wet 236 | Kridsol HP Premium | Kridsol HP Power ",
        // | Kridsol WK | Kridsol Wet SQ | Kridsol CB Deter
      },
      {
        icon: TreePalm,
        title: "Agrochemical Formulation Aids",
        description:
          "Supporting pesticide, herbicide, and fertilizer formulations, our emulsifiers and surfactant blends are tailored for SC, EC, EW, SL, and WDG systems with superior dispersion and stability.",
        img: "/industrycard2.jpg",
        iconColor: "#3dff67",
        keyProducts:
          "Gaurilox CV 771 | Gaurilox CV 772 |  Gaurilox 551 | Gaurilox 552 |  Kridsol WK    ",
        // | Gourinex VS   | Gourinex PSTAB   | Kridsol Quest | Kridsol CB Deter  | Kridsol PSCA
      },
      {
        icon: BrushIcon,
        title: "Personal Care & Cosmetic Bases",
        description:
          "Our mild surfactant blends and emulsifiers ensure skin-friendly, stable, and efficient formulations in shampoos, hand washes, creams, and cleaners for personal care brands.",
        img: "/industrycard3.jpg",
        iconColor: "#81611b",
        keyProducts:
          "Kridsol WK |    Gaurilox CV 771  | Gourilox CV 772  | Kridsol PSCA    ",
        // Kridsol Quest|Gaurilox 552 (for safe formulations)
      },
      {
        icon: School2Icon,
        title: "Industrial & Institutional Cleaning",
        description:
          "Wetting and degreasing solutions engineered for floor cleaners, industrial degreasers, sanitizers, and multi-surface formulations, ensuring deep cleaning and minimal residue.",
        img: "/industrycard4.jpg",
        iconColor: "#b05bf7",
        keyProducts:
          "Kridsol Wet SQ | Kridsol WK  | Kridsol Wet 235  | Kridsol Wet 236  | Kridsol HP Power ",
        // | Kridsol PSCA  | Kridsol Quest  | Gaurilox CV 772 | Kridsol HP Premium  | Kridsol CB Deter
      },
      {
        icon: PaintBucket,
        title: "Paints, Inks & Coatings",
        description:
          "Our emulsifiers and surfactant systems support emulsion polymerization, pigment dispersion, and resin blending for high-performance paints and coatings.",
        img: "/industrycard5.jpg",
        iconColor: "#e1f181",
        keyProducts:
          "Kridsol CB Deter |  Gaurilox 551 | Gaurilox 552 | Gourilex CV 771  ",
        // | Gourilox CV 772  | Kridsol Quest | Kridsol PSCA
      },
      {
        icon: GlassWaterIcon,
        title: "Water Treatment",
        description:
          "Chelating and buffering agents that optimize metal removal, scale control, and oxidative stability in both municipal and industrial water treatment operations.",
        img: "/industrycard6.jpg",
        iconColor: "#3e8aee",
        keyProducts:
          "Kridsol Quest | GauriNex VS | Kridsol PSCA  | GauriNex PSTAB",
      },
      {
        icon: CarFront,
        title: "Oilfield & Lubricant Additives",
        description:
          "Supporting upstream and downstream chemical needs with low-foam surfactants, demulsifiers, and wetting agents for drilling fluids and oilfield processing.",
        img: "/industrycard7.jpg",
        iconColor: "#ecf789",
        keyProducts:
          "Kridsol WK | Gaurilox CV 771 | Gourilox CV 772  | Kridsol CB Deter | Kridsol Quest",
      },
      {
        icon: Box,
        title: "Leather, Paper & Pulp",
        description:
          "Performance-focused auxiliaries for leather softening, paper surface treatment, and fiber modification, improving wetting, dispersing, and fiber penetration.",
        img: "/industrycard8.jpg",
        iconColor: "#d8a87c",
        keyProducts:
          "Kridsol Wet BS | Kridsol CB Deter  | Kridsol VAL  | Gaurilox 551 | Gaurilox CV 772",
      },
    ],
    []
  );

  return (
    <section
      id="industry"
      className="w-full page-container flex flex-col justify-center items-center px-4 sm:px-6 md:px-8 lg:px-12 py-12 md:py-16 lg:py-20 bg-gradient-to-br from-white to-[#f5fafa]"
    >
      <h2 className="text-2xl sm:text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
        Industries
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-6 lg:gap-10 w-full max-w-[1600px]">
        {industries.map((item, index) => (
          <IndustryCard key={index} {...item} />
        ))}
      </div>
    </section>
  );
});

Industries.displayName = "Industries";

export default Industries;    title,
    description,
    keyProducts,
    img,
    iconColor = "white",
  }) => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
    const [imageLoaded, setImageLoaded] = useState(false);

    React.useEffect(() => {
      if (!img) return;
      const preload = new Image();
      preload.src = img;
      preload.onload = () => setImageLoaded(true);
    }, [img]);

    return (
      <div
        ref={ref}
        className="relative w-full h-[8rem] md:h-[13rem] lg:h-[18rem] rounded-2xl overflow-hidden shadow-md hover:shadow-lg 
                 transition flex items-center justify-center text-center group"
      >
        <Link
          to={`/industry/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
          className="block w-full h-full"
        >
          {/* Background Image */}
          {img && (
            <div
              className="absolute inset-0 bg-cover bg-center filter blur-[3px] scale-110"
              style={{ backgroundImage: `url(${img})` }}
            />
          )}
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Default Content */}
          <div
            className="relative w-full max-w-sm mx-auto bg-gradient-to-br from-[#1381c4] to-[#199b9d] rounded-xl shadow-lg overflow-hidden group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={() => setIsHovered(!isHovered)}
          >
            <div className="p-6 flex flex-col items-center text-center transition-all duration-300">
              {Icon && (
                <div className="w-16 h-16 p-3 border-2 border-white flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm mb-4">
                  <Icon className="w-8 h-8" stroke="none" fill={iconColor} />
                </div>
              )}

              <h3 className="text-xl font-bold text-white drop-shadow-lg mb-2">
                {title}
              </h3>

              <p
                className={`text-white text-sm transition-all duration-300 overflow-hidden
          ${isHovered ? "max-h-32 opacity-100" : "max-h-0 opacity-0"} 
          md:max-h-32 md:opacity-100`}
              >
                {description}
              </p>

              {/* Mobile-only indicator */}
              <div className="mt-3 md:hidden">
                <span className="text-xs text-white/80">
                  {isHovered ? "Tap to close" : "Tap for details"}
                </span>
              </div>
            </div>
          </div>

          {/* Hover Content */}
          <div
            className="absolute inset-0 flex items-center justify-center bg-[#1381c4] text-white px-4 md:px-2
  opacity-0 transition-opacity duration-300 md:group-hover:opacity-100"
          >
            <ul className="list-disc grid grid-cols-1 lg:grid-cols-2 gap-x-4 gap-y-2 justify-items-start p-4 m-0">
              {keyProducts.split("|").map((product, idx) => (
                <li
                  key={idx}
                  className="text-[10px] md:text-sm lg:text-md max-w-[180px] m-0 lg:m-2"
                >
                  {product.trim()}
                </li>
              ))}
            </ul>
          </div>
        </Link>
      </div>
    );
  }
);

IndustryCard.displayName = "IndustryCard";

// Memoized Industries component
const Industries = React.memo(() => {
  const industries = useMemo(
    () => [
      {
        icon: ShirtIcon,
        title: "Textile, Pretreatment & Finishing",
        description:
          "Our specialty textile auxiliaries enhance fiber performance, color depth, and processing stability during pre-treatment, dyeing, and finishing. Formulated for cotton, rayon, polyester, and blends.",

        img: "https://i.pinimg.com/736x/b8/94/72/b894726ab1f34c192b3e279c194e7650.jpg",
        iconColor: "red",
        keyProducts:
          "GauriNex CHEL-IR | GauriNex PSTAB | GauriNex VS | GauriNex AJG | GauriNex ORF ",
        // | Kridsol VAL | Kridsol Quest  | Kridsol PSCA
      },
      {
        icon: BrushCleaning,
        title: "Detergent & Cleaning Chemicals",
        description:
          "Designed for home care, institutional, and industrial cleaning, our surfactants and wetting agents improve foam control, soil removal, and formulation performance in liquid and powder detergents.",
        img: "/industrycard1.jpg",
        iconColor: "#4ebad4",
        keyProducts:
          "Kridsol Wet 235 | Kridsol Wet 236 | Kridsol HP Premium | Kridsol HP Power ",
        // | Kridsol WK | Kridsol Wet SQ | Kridsol CB Deter
      },
      {
        icon: TreePalm,
        title: "Agrochemical Formulation Aids",
        description:
          "Supporting pesticide, herbicide, and fertilizer formulations, our emulsifiers and surfactant blends are tailored for SC, EC, EW, SL, and WDG systems with superior dispersion and stability.",
        img: "/industrycard2.jpg",
        iconColor: "#3dff67",
        keyProducts:
          "Gaurilox CV 771 | Gaurilox CV 772 |  Gaurilox 551 | Gaurilox 552 |  Kridsol WK    ",
        // | Gourinex VS   | Gourinex PSTAB   | Kridsol Quest | Kridsol CB Deter  | Kridsol PSCA
      },
      {
        icon: BrushIcon,
        title: "Personal Care & Cosmetic Bases",
        description:
          "Our mild surfactant blends and emulsifiers ensure skin-friendly, stable, and efficient formulations in shampoos, hand washes, creams, and cleaners for personal care brands.",
        img: "/industrycard3.jpg",
        iconColor: "#81611b",
        keyProducts:
          "Kridsol WK |    Gaurilox CV 771  | Gourilox CV 772  | Kridsol PSCA    ",
        // Kridsol Quest|Gaurilox 552 (for safe formulations)
      },
      {
        icon: School2Icon,
        title: "Industrial & Institutional Cleaning",
        description:
          "Wetting and degreasing solutions engineered for floor cleaners, industrial degreasers, sanitizers, and multi-surface formulations, ensuring deep cleaning and minimal residue.",
        img: "/industrycard4.jpg",
        iconColor: "#b05bf7",
        keyProducts:
          "Kridsol Wet SQ | Kridsol WK  | Kridsol Wet 235  | Kridsol Wet 236  | Kridsol HP Power ",
        // | Kridsol PSCA  | Kridsol Quest  | Gaurilox CV 772 | Kridsol HP Premium  | Kridsol CB Deter
      },
      {
        icon: PaintBucket,
        title: "Paints, Inks & Coatings",
        description:
          "Our emulsifiers and surfactant systems support emulsion polymerization, pigment dispersion, and resin blending for high-performance paints and coatings.",
        img: "/industrycard5.jpg",
        iconColor: "#e1f181",
        keyProducts:
          "Kridsol CB Deter |  Gaurilox 551 | Gaurilox 552 | Gourilex CV 771  ",
        // | Gourilox CV 772  | Kridsol Quest | Kridsol PSCA
      },
      {
        icon: GlassWaterIcon,
        title: "Water Treatment",
        description:
          "Chelating and buffering agents that optimize metal removal, scale control, and oxidative stability in both municipal and industrial water treatment operations.",
        img: "/industrycard6.jpg",
        iconColor: "#3e8aee",
        keyProducts:
          "Kridsol Quest | GauriNex VS | Kridsol PSCA  | GauriNex PSTAB",
      },
      {
        icon: CarFront,
        title: "Oilfield & Lubricant Additives",
        description:
          "Supporting upstream and downstream chemical needs with low-foam surfactants, demulsifiers, and wetting agents for drilling fluids and oilfield processing.",
        img: "/industrycard7.jpg",
        iconColor: "#ecf789",
        keyProducts:
          "Kridsol WK | Gaurilox CV 771 | Gourilox CV 772  | Kridsol CB Deter | Kridsol Quest",
      },
      {
        icon: Box,
        title: "Leather, Paper & Pulp",
        description:
          "Performance-focused auxiliaries for leather softening, paper surface treatment, and fiber modification, improving wetting, dispersing, and fiber penetration.",
        img: "/industrycard8.jpg",
        iconColor: "#d8a87c",
        keyProducts:
          "Kridsol Wet BS | Kridsol CB Deter  | Kridsol VAL  | Gaurilox 551 | Gaurilox CV 772",
      },
    ],
    []
  );

  return (
    <section
      id="industry"
      className="w-full page-container flex flex-col justify-center items-center px-4 sm:px-6 md:px-8 lg:px-12 py-12 md:py-16 lg:py-20 bg-gradient-to-br from-white to-[#f5fafa]"
    >
      <h2 className="text-2xl sm:text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
        Industries
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-6 lg:gap-10 w-full max-w-[1600px]">
        {industries.map((item, index) => (
          <IndustryCard key={index} {...item} />
        ))}
      </div>
    </section>
  );
});

Industries.displayName = "Industries";

export default Industries;
