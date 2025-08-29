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
  ({ icon: Icon, title, description, img, iconColor = "white" }) => {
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
      <div className="relative w-[22rem] lg:w-[25rem] h-[14rem] lg:h-[15rem] rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition flex items-center justify-center text-center group">
        {/* Background Image with Blur */}
        <Link
          to={`/industry/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
          className="block hover:text-blue-900 transition px-2 py-1"
          onClick={() => setIsIndustryOpen(false)}
        >
          {img && (
            <div
              className="absolute inset-0 bg-cover bg-center filter blur-[3px] bg-black/5 scale-110"
              style={{ backgroundImage: `url(${img})` }}
            />
          )}

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Default Content (icon + title) */}
          <div className="relative z-10 p-6 flex flex-col items-center justify-center gap-3 transition-opacity duration-300 group-hover:opacity-0">
            {Icon && (
              <div className="w-12 h-12 lg:h-16 lg:w-16 p-2 border border-white flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <Icon
                  className="w-6 h-6 lg:h-10 lg:w-10"
                  stroke="none"
                  fill={iconColor}
                />
              </div>
            )}
            <h3 className="text-2xl lg:text-3xl font-bold text-white drop-shadow-lg">
              {title}
            </h3>
          </div>

          {/* Hover Content (description only) */}
          <div className="absolute inset-0 flex items-center justify-center bg-blue-600/90 text-white px-6 text-lg font-medium opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {description}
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
        description: "Advanced solutions for Additive Manufacturing",
        img: "https://i.pinimg.com/736x/b8/94/72/b894726ab1f34c192b3e279c194e7650.jpg",
        iconColor: "red",
      },
      {
        icon: BrushCleaning,
        title: "Detergent & Cleaning Chemicals",
        description: "Enhanced adhesion and sealing solutions",
        img: "/industrycard1.jpg",
        iconColor: "#4ebad4",
      },
      {
        icon: TreePalm,
        title: "Agrochemical Formulation Aids",
        description: "Smart and sustainable agriculture products",
        img: "/industrycard2.jpg",
        iconColor: "#3dff67",
      },
      {
        icon: BrushIcon,
        title: "Personal Care & Cosmetic Bases",
        description: "Solving the global food challenge",
        img: "/industrycard3.jpg",
        iconColor: "#81611b",
      },
      {
        icon: School2Icon,
        title: "Industrial & Institutional Cleaning",
        description: "Driving innovation in transportation",
        img: "/industrycard4.jpg",
        iconColor: "#b05bf7",
      },
      {
        icon: PaintBucket,
        title: "Paints, Inks & Coatings",
        description: "Innovative battery solutions",
        img: "/industrycard5.jpg",
        iconColor: "#e1f181",
      },
      {
        icon: GlassWaterIcon,
        title: "Water Treatment",
        description: "Chemical solutions for sustainable construction",
        img: "/industrycard6.jpg",
        iconColor: "#3e8aee",
      },
      {
        icon: CarFront,
        title: "Oilfield & Lubricant Additives",
        description: "Making a difference with catalysts",
        img: "/industrycard7.jpg",
        iconColor: "#ecf789",
      },
      {
        icon: Box,
        title: "Leather, Paper & Pulp",
        description: "Making a difference with catalysts",
        img: "/industrycard8.jpg",
        iconColor: "#d8a87c",
      },
    ],
    []
  );

  return (
    <section
      id="industry"
      className="w-full flex flex-col primary-bg justify-center items-center mt-[-4rem] lg:mt-0 sm:px-6 py-16"
    >
      <h2 className="text-4xl white-text lg:text-5xl uppercase font-bold text-center mb-10">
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
