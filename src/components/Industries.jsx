import React from "react";
import IndustryCard from "./IndustryCard";
import {
  Box,
  BrushCleaning,
  BrushIcon,
  CarFront,
  GlassWaterIcon,
  PaintBucket,
  School2Icon,
  ShirtIcon,
  TreePalm,
} from "lucide-react";

const industries = [
  {
    icon: ShirtIcon,
    title: "Textile, Pretreatment & Finishing",
    description: ["Advanced solutions for Additive Manufacturing"],
    img: "https://i.pinimg.com/736x/b8/94/72/b894726ab1f34c192b3e279c194e7650.jpg",
    iconColor: "red",
  },
  {
    icon: BrushCleaning,
    title: "Detergent & Cleaning Chemicals",
    description: "Enhanced adhesion and sealing solutions",
    img: "/industrycard1.jpg",
    iconColor: "#4ebad4ff",
  },
  {
    icon: TreePalm,
    title: "Agrochemical Formulation Aids",
    description: "Smart and sustainable agriculture products",
    img: "/industrycard2.jpg",
    iconColor: "#3dff67ff",
  },
  {
    icon: BrushIcon,
    title: "Personal Care & Cosmetic Bases",
    description: "Solving the global food challenge",
    img: "/industrycard3.jpg",
    iconColor: "#81611bff",
  },
  {
    icon: School2Icon,
    title: "Industrial & Institutional Cleaning",
    description: "Driving innovation in transportation",
    img: "/industrycard4.jpg",
    iconColor: "#b05bf7ff",
  },
  {
    icon: PaintBucket,
    title: "Paints, Inks & Coatings",
    description: "Innovative battery solutions",
    img: "/industrycard5.jpg",
    iconColor: "#e1f181ff",
  },
  {
    icon: GlassWaterIcon,
    title: "Water Treatment",
    description: "Chemical solutions for sustainable construction",
    img: "/industrycard6.jpg",
    iconColor: "#3e8aeeff",
  },
  {
    icon: CarFront,
    title: "Oilfield & Lubricant Additives",
    description: "Making a difference with catalysts",
    img: "/industrycard7.jpg",
    iconColor: "rgba(236, 247, 137, 1)",
  },
  {
    icon: Box,
    title: "Leather, Paper & Pulp",
    description: "Making a difference with catalysts",
    img: "/industrycard8.jpg",
    iconColor: "#d8a87cff",
  },
];

const Industries = () => {
  return (
    <section
      id="industry"
      className="w-full flex flex-col primary-bg justify-center items-center mt-[-4rem] lg:mt-0 sm:px-6 py-16"
    >
      <h2 className="text-4xl white-text lg:text-5xl font-bold text-center mb-10">
        Industries
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {industries.map((item, index) => (
          <IndustryCard key={index} {...item} iconColor={item.iconColor} />
        ))}
      </div>
    </section>
  );
};

export default Industries;
