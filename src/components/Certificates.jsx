import React from "react";

const Certificates = () => {
  const certificates = [
    "certificate1.png",
    "certificate2.png",
    "certificate3.png",
    "certificate4.png",
    "certificate5.png",
    "certificate2.png",
  ];

  // Duplicate list for seamless infinite scroll
  const logos = [...certificates, ...certificates];

  return (
    <section className="w-full py-16 bg-gradient-to-r from-[#1381c4] via-[#46c6f0] to-[#7dd3fc]">
      <h2 className="text-4xl lg:text-5xl font-extrabold text-white text-center mb-12 drop-shadow-lg">
        Our Certificates
      </h2>

      <div className="relative border-y border-white/30 h-[16rem] flex items-center overflow-hidden">
        <div className="scroll-track flex space-x-20 animate-scroll">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 flex flex-col items-center justify-center group"
            >
              <img
                src={logo}
                alt={`certificate-${index}`}
                className="w-32 lg:w-44 h-auto object-contain opacity-80 group-hover:opacity-100 transition-transform duration-300 group-hover:scale-105 drop-shadow-md"
              />
              <p className="mt-3 text-white/90 text-sm font-medium group-hover:text-white transition">
                Certificate {index + 1}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Gradient fade edges for smooth look */}
      <div className="relative top-0 left-0 w-20 h-full bg-gradient-to-r from-[#1381c4] to-transparent pointer-events-none"></div>
      <div className="relative top-0 right-0 w-20 h-full bg-gradient-to-l from-[#1381c4] to-transparent pointer-events-none"></div>

      {/* Scroll Animation */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scroll 25s linear infinite;
          }
        `}
      </style>
    </section>
  );
};

export default Certificates;
