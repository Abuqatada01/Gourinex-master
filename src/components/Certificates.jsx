import React from "react";

const Certificates = () => {
  const certificates = [
    { src: "certificate1.png", alt: "Verified License" },
    { src: "certificate2.png", alt: "Quality Product" },
    { src: "certificate3.png", alt: "Satisfaction Guaranteed" },
    { src: "certificate4.png", alt: "Pro Clean Promise" },
    { src: "certificate5.png", alt: "Proud Partner" },
  ];

  return (
    <section className="w-full py-16 bg-gradient-to-r from-[#1381c4] via-[#46c6f0] to-[#7dd3fc] flex items-center justify-center px-6">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-lg flex flex-col lg:flex-row items-center justify-between gap-10 px-8 lg:px-14 py-10">
        {/* Left Content */}
        <h2 className="text-3xl  lg:text-5xl primary-font uppercase font-bold text-center white-text ">
          Certificates
        </h2>
        {/* Right Content - Certificates */}
        <div className="flex-1 flex flex-wrap lg:flex-nowrap justify-center lg:justify-center gap-10">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center transition-transform hover:scale-105"
            >
              <img
                src={cert.src}
                alt={cert.alt}
                className="w-20 h-20 lg:w-26 lg:h-26 object-contain"
              />
              <p className="mt-2 text-sm secondary-font text-gray-700 font-medium text-center">
                {cert.alt}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
