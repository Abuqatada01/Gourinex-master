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
    <section className="w-full py-10 primary-bg overflow-hidden">
      <h2 className="text-3xl white-text  mb-6 lg:mb-8 px-4 lg:px-[4rem] lg:text-5xl font-bold text-center">
        Certificates
      </h2>

      <div className="relative bg-primary border border-[#fff8] h-[15rem] flex items-center overflow-hidden">
        <div className="scroll-track flex space-x-20">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 flex items-center justify-center"
            >
              <img
                src={logo}
                alt={`certificate-${index}`}
                className="w-28 h-auto lg:w-[12rem] mr-8 lg:mr-[4rem] lg:h-[12rem] object-contain opacity-70 hover:opacity-100 transition"
              />
              <hr className="border border-[#fff8] h-[15rem] mx-4" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
