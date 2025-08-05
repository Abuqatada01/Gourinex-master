import React from "react";
import IndustryCard from "./IndustryCard";

const industries = [
  {
    title: "Textile, Pretreatment & Finishing",
    description: "Advanced solutions for Additive Manufacturing",
  },
  {
    title: "Detergent & Cleaning Chemicals",
    description: "Enhanced adhesion and sealing solutions",
  },

  {
    title: "Agrochemical Formulation Aids",
    description: "Smart and sustainable agriculture products",
  },
  {
    title: "Personal Care & Cosmetic Bases",
    description: "Solving the global food challenge",
  },
  {
    title: "Industrial & Institutional Cleaning (I&I)",
    description: "Driving innovation in transportation",
  },
  {
    title: "Paints, Inks & Coatings",
    description: "Innovative battery solutions",
  },
  {
    title: "Water Treatment",
    description: "Chemical solutions for sustainable construction",
  },
  {
    title: "Oilfield & Lubricant Additives",
    description: "Making a difference with catalysts",
  },
  {
    title: "Leather, Paper & Pulp",
    description: "Making a difference with catalysts",
  },
];

const Industries = () => {
  return (
    <section
      id="industry"
      className="w-full lg:w-[85%] mx-auto px-4 mt-[-3rem] sm:px-6 py-16"
    >
      <h2 className="text-4xl font-semibold text-center mb-10">Industries</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {industries.map((item, index) => (
          <IndustryCard
            key={index}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
};

export default Industries;
