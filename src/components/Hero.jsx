import React from "react";
import { motion } from "framer-motion";
import ScrollReveal from "../Reactbits/ScrollReveal";

const textLines = [
  "With a rich 25-year history, Ultima Chemicals has proudly anchored itself in the heart of India, evolving into a trusted force in the realm of Specialty Chemicals.",
  "Our dedicated team has cultivated deep connections, serving as the vital bridge between discerning clients in the chemical industry and global pioneers.",
  "With a robust global network and a diverse product range, Ultima Chemicals has emerged as a dependable partner for a multitude of industries.",
];

const Hero = () => {
  return (
    <section className="w-full mt-16">
      {/* Hero Background */}
      <div className="relative w-full h-[270px] md:h-[52.75rem] lg:h-[53rem] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/Hero.png')",
            filter: "blur(4px)",
            transform: "scale(1.05)",
          }}
        />
        <div className="relative z-10 w-full h-full flex items-end justify-center bg-black/40">
          <a
            href="/catalogue.pdf"
            className="mb-6 bg-blue-900 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-full shadow transition"
          >
            Download Catalogue
          </a>
        </div>
      </div>

      <div className="p-4 m-4">
        <h2 className="text-xl font-semibold md:text-3xl lg:text-4xl text-center ">
          About Us
        </h2>
        <div className="text-lg md:text-3xl lg:px-[23rem] lg:py-[4rem] ">
          <ScrollReveal
            baseOpacity={5}
            enableBlur={true}
            baseRotation={0}
            blurStrength={10}
          >
            "With a rich 25-year history, Ultima Chemicals has proudly anchored
            itself in the heart of India, evolving into a trusted force in the
            realm of Specialty Chemicals.", "Our dedicated team has cultivated
            deep connections, serving as the vital bridge between discerning
            clients in the chemical industry and global pioneers.", "With a
            robust global network and a diverse product range, Ultima Chemicals
            has emerged as a dependable partner for a multitude of industries."
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Hero;
