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
    description: "Advanced solutions for Additive Manufacturing",
  },
  {
    icon: BrushCleaning,
    title: "Detergent & Cleaning Chemicals",
    description: "Enhanced adhesion and sealing solutions",
  },

  {
    icon: TreePalm,
    title: "Agrochemical Formulation Aids",
    description: "Smart and sustainable agriculture products",
  },
  {
    icon: BrushIcon,
    title: "Personal Care & Cosmetic Bases",
    description: "Solving the global food challenge",
  },
  {
    icon: School2Icon,
    title: "Industrial & Institutional Cleaning",
    description: "Driving innovation in transportation",
  },
  {
    icon: PaintBucket,
    title: "Paints, Inks & Coatings",
    description: "Innovative battery solutions",
  },
  {
    icon: GlassWaterIcon,
    title: "Water Treatment",
    description: "Chemical solutions for sustainable construction",
  },
  {
    icon: CarFront,
    title: "Oilfield & Lubricant Additives",
    description: "Making a difference with catalysts",
  },
  {
    icon: Box,
    title: "Leather, Paper & Pulp",
    description: "Making a difference with catalysts",
  },
];

const Industries = () => {
  return (
    <section
      id="industry"
      className="w-full  flex flex-col primary-bg justify-center items-center mt-[-4rem] lg:mt-4 sm:px-6 py-16"
    >
      <h2 className="text-4xl primary-text lg:text-5xl font-bold text-center mb-10">
        Industries
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {industries.map((item, index) => (
          <IndustryCard key={index} {...item} />
        ))}
      </div>
    </section>
  );
};

export default Industries;
