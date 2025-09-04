import React, { useState, useMemo, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

// Lazy load the icons to reduce initial bundle size
const ShirtIcon = lazy(() =>
  import("lucide-react").then((module) => ({ default: module.ShirtIcon }))
);
const BrushCleaning = lazy(() =>
  import("lucide-react").then((module) => ({ default: module.BrushCleaning }))
);
const TreePalm = lazy(() =>
  import("lucide-react").then((module) => ({ default: module.TreePalm }))
);
const BrushIcon = lazy(() =>
  import("lucide-react").then((module) => ({ default: module.BrushIcon }))
);
const School2Icon = lazy(() =>
  import("lucide-react").then((module) => ({ default: module.School2Icon }))
);
const PaintBucket = lazy(() =>
  import("lucide-react").then((module) => ({ default: module.PaintBucket }))
);
const GlassWaterIcon = lazy(() =>
  import("lucide-react").then((module) => ({ default: module.GlassWaterIcon }))
);
const CarFront = lazy(() =>
  import("lucide-react").then((module) => ({ default: module.CarFront }))
);
const Box = lazy(() =>
  import("lucide-react").then((module) => ({ default: module.Box }))
);

// Fallback component for lazy loading
const IconPlaceholder = () => (
  <div className="w-12 h-12 lg:h-16 lg:w-16 p-2 border border-white flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
    <div className="w-6 h-6 lg:h-10 lg:w-10 bg-gray-300 opacity-50 rounded"></div>
  </div>
);

// Optimized IndustryCard component with memoization
const IndustryCard = React.memo(
  ({
    icon: Icon,
    title,
    description,
    keyProducts,
    img,
    iconColor = "white",
  }) => {
    const { ref, inView } = useInView({
      triggerOnce: true,
      threshold: 0.1, // Reduced threshold for earlier triggering
    });

    const [imageLoaded, setImageLoaded] = useState(false);

    // Preload the image
    React.useEffect(() => {
      if (!img) return;

      const image = new Image();
      image.src = img;
      image.onload = () => setImageLoaded(true);
    }, [img]);

    return (
      <div className="relative w-[22rem] lg:w-[27rem] h-[14rem] lg:h-[17rem] rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition flex items-center justify-center text-center group">
        {/* Background Image with Blur */}
        <Link
          to={`/industry/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
          className="block hover:text-blue-900 transition px-1 py-1"
          onClick={() => setIsIndustryOpen(false)}
        >
          {img && (
            <div
              className="absolute inset-0 bg-cover bg-center filter blur-[3px] bg-black/5 scale-110"
              style={{ backgroundImage: `url(${img})` }}
            />
          )}

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Default Content (icon + title) */}
          <div className="relative z-10 p-2 flex flex-col items-center justify-center gap-3 transition-opacity duration-300 group-hover:opacity-0">
            {Icon && (
              <div className="w-12 h-12 lg:h-16 lg:w-16 p-2 border border-white flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <Icon
                  className="w-6 h-6 lg:h-10 lg:w-10"
                  stroke="none"
                  fill={iconColor}
                />
              </div>
            )}
            <h3 className="text-2xl secondary-font lg:text-2xl font-bold text-white drop-shadow-lg">
              {title}
            </h3>
            <h3 className="text-md secondary-font ml-[0.35rem] text-left lg:text-md font-normal text-white drop-shadow-lg line-clamp-3">
              {description}
            </h3>
          </div>

          {/* Hover Content (description only) */}
          <div className="absolute inset-0 flex items-center justify-center bg-blue-600/90 text-white px-6 text-lg secondary-font font-medium opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <ul className="grid grid-cols-2 gap-x-6 list-disc list-inside text-left space-y-2">
              {keyProducts.split("|").map((product, idx) => (
                <li key={idx} className="text-sm lg:text-base">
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
          "GauriNex CHEL-IR | GauriNex PSTAB | GauriNex VS | GauriNex AJG | GauriNex ORF | Kridsol VAL | Kridsol Quest  | Kridsol PSCA",
      },
      {
        icon: BrushCleaning,
        title: "Detergent & Cleaning Chemicals",
        description:
          "Designed for home care, institutional, and industrial cleaning, our surfactants and wetting agents improve foam control, soil removal, and formulation performance in liquid and powder detergents.",
        img: "/industrycard1.jpg",
        iconColor: "#4ebad4",
        keyProducts:
          "Kridsol Wet 235 | Kridsol Wet 236 | Kridsol HP Premium | Kridsol HP Power | Kridsol WK | Kridsol Wet SQ | Kridsol CB Deter",
      },
      {
        icon: TreePalm,
        title: "Agrochemical Formulation Aids",
        description:
          "Supporting pesticide, herbicide, and fertilizer formulations, our emulsifiers and surfactant blends are tailored for SC, EC, EW, SL, and WDG systems with superior dispersion and stability.",
        img: "/industrycard2.jpg",
        iconColor: "#3dff67",
        keyProducts:
          "Gaurilox CV 771 | Gaurilox CV 772 |  Gaurilox 551 | Gaurilox 552 |  Kridsol WK  | Kridsol CB Deter  | Kridsol PSCA   | Gourinex VS   | Gourinex PSTAB   | Kridsol Quest",
      },
      {
        icon: BrushIcon,
        title: "Personal Care & Cosmetic Bases",
        description:
          "Our mild surfactant blends and emulsifiers ensure skin-friendly, stable, and efficient formulations in shampoos, hand washes, creams, and cleaners for personal care brands.",
        img: "/industrycard3.jpg",
        iconColor: "#81611b",
        keyProducts:
          "Kridsol WK |    Gaurilox CV 771 | Gourilox CV 772  | Kridsol PSCA  | Kridsol Quest|Gaurilox 552 (for safe formulations) ",
      },
      {
        icon: School2Icon,
        title: "Industrial & Institutional Cleaning",
        description:
          "Wetting and degreasing solutions engineered for floor cleaners, industrial degreasers, sanitizers, and multi-surface formulations, ensuring deep cleaning and minimal residue.",
        img: "/industrycard4.jpg",
        iconColor: "#b05bf7",
        keyProducts:
          "Kridsol Wet SQ | Kridsol WK  | Kridsol Wet 235  | Kridsol Wet 236  | Kridsol HP Power | Kridsol HP Premium  | Kridsol CB Deter | Kridsol PSCA  | Kridsol Quest  | Gaurilox CV 772",
      },
      {
        icon: PaintBucket,
        title: "Paints, Inks & Coatings",
        description:
          "Our emulsifiers and surfactant systems support emulsion polymerization, pigment dispersion, and resin blending for high-performance paints and coatings.",
        img: "/industrycard5.jpg",
        iconColor: "#e1f181",
        keyProducts:
          "Kridsol CB Deter |  Gaurilox 551 | Gaurilox 552 | Gourilex CV 771  | Gourilox CV 772  | Kridsol Quest | Kridsol PSCA",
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
      className="w-full flex flex-col primary-bg justify-center items-center mt-[-4rem] lg:mt-0 sm:px-6 py-16"
    >
      <h2 className="text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-blue-600 via-teal-500 to-purple-600 bg-clip-text text-transparent">
        INDUSTRIES
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {industries.map((item, index) => (
          <IndustryCard key={index} {...item} />
        ))}
      </div>
    </section>
  );
});

Industries.displayName = "Industries";

export default Industries;
