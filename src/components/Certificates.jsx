import React from "react";

const Certificates = () => {
  const certificates = [
    { src: "certificate1.png", alt: "Verified License" },
    { src: "certificate2.png", alt: "Quality Product" },
    { src: "certificate3.png", alt: "Halal Certified" },
    { src: "certificate4.png", alt: "Pro Clean Promise" },
    { src: "certificate5.png", alt: "ISO 45001:2018" },
    { src: "certificate6.png", alt: "ISO 14001:2015" },
    { src: "certificate7.png", alt: "ISO 9001:2015" },
  ];

  return (
    <section className="w-full py-10 bg-gradient-to-r from-[#1381c4] via-[#46c6f0] to-[#7dd3fc] flex items-center justify-center px-6">
      <div className="w-full max-w-[1550px] bg-white rounded-2xl shadow-xl flex flex-col items-center gap-10 px-6 lg:px-14 py-12">
        {/* Heading */}
        <h2 className="text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-blue-600 via-teal-500 to-purple-600 bg-clip-text text-transparent">
          Certificates
        </h2>

        {/* Certificates Row */}
        <div className="flex w-full overflow-x-auto justify-between items-center gap-10 scrollbar-hide">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center flex-shrink-0 transition-transform hover:scale-105 hover:shadow-lg rounded-xl p-2"
            >
              <img
                src={cert.src}
                alt={cert.alt}
                loading="lazy"
                className="w-28 h-28 object-contain"
              />
              <p className="mt-3 text-sm secondary-font text-gray-800 font-semibold text-center whitespace-nowrap">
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
