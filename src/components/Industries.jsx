import React from "react";
import IndustryCard from "./IndustryCard";

const industries = [
  {
    title: "ADDITIVE MANUFACTURING",
    description: "Advanced solutions for Additive Manufacturing",
  },
  {
    title: "ADHESIVES & SEALANTS",
    description: "Enhanced adhesion and sealing solutions",
  },
  { title: "AEROSPACE", description: "Solutions for aerospace applications" },
  {
    title: "AGRICULTURE",
    description: "Smart and sustainable agriculture products",
  },
  {
    title: "ANIMAL NUTRITION & HEALTH",
    description: "Solving the global food challenge",
  },
  {
    title: "AUTOMOTIVE & TRANSPORTATION",
    description: "Driving innovation in transportation",
  },
  { title: "BATTERY", description: "Innovative battery solutions" },
  {
    title: "BUILDING, CONSTRUCTION & INFRASTRUCTURE",
    description: "Chemical solutions for sustainable construction",
  },
  { title: "CATALYSTS", description: "Making a difference with catalysts" },
];

const Industries = () => {
  return (
    <section id="industry" className="max-w-6xl mx-auto px-4 py-16">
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
