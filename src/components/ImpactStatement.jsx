import React from "react";

const ImpactStatement = () => {
  return (
    <div className="relative max-w-8xl mt-4 lg:mt-[2rem] mx-auto p-6  overflow-hidden shadow-lg">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-100">
          <img
            src="/industrycard2.jpg"
            alt="Sustainability banner"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="relative flex flex-col justify-center items-center z-10 text-white">
        <div className="text-center mb-8">
          <h2 className="text-3xl text-white uppercase font-bold mb-3">
            Sustainability Promise
          </h2>
          <div className="w-20 h-1 bg-blue-300 mx-auto rounded-full"></div>
        </div>

        {/* Quote Style Div */}
        <div className="bg-blue-900/70 lg:w-[90%] flex md:w-[920px] backdrop-blur-[2px] p-10 rounded-xl shadow-md mb-8 border border-blue-400/30 relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600"></div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600"></div>

          <div className="text-center relative">
            <svg
              className="w-12 h-12 text-blue-30/50 absolute md:-top-6 md:-left-5 -top-3 -left-7 lg:-top-5 lg:-left-8 transform -rotate-[12] "
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
            </svg>

            <p className="text-xl secondary-fontmd:ml-2 lg:text-2xl secondary-font italic leading-relaxed z-30 text-white">
              We're not just creating chemistry — we're creating impact. Every
              drop we save, every gram of CO₂ we reduce, and every safer product
              we deliver adds to a
              <span className="font-semibold text-white">
                {" "}
                greener, smarter, and more responsible future
              </span>
              .
            </p>

            <svg
              className="w-12 h-12 text-blue-30/50 absolute -bottom-2 -right-2 transform rotate-180 "
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
            </svg>
          </div>
        </div>
        <div className="bg-blue-900/70 lg:w-[90%] flex md:w-[920px] backdrop-blur-[2px] p-10 rounded-xl shadow-md mb-8 border border-blue-400/30 relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600"></div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600"></div>

          <div className="text-center relative">
            <svg
              className="w-12 h-12 text-blue-30/50 absolute md:-top-6 md:-left-5 -top-3 -left-7 lg:-top-5 lg:-left-8 transform -rotate-[12] "
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
            </svg>

            <p className="text-xl secondary-fontmd:ml-2 uppercase lg:text-2xl secondary-font italic leading-relaxed z-30 text-white">
              From textile auxiliaries to formulation aids, every product we
              create is backed by purpose — for the industry, for the planet,
              for generations.
              <span className="font-semibold text-white">
                {" "}
                greener, smarter, and more responsible future
              </span>
              .
            </p>

            <svg
              className="w-12 h-12 text-blue-30/50 absolute -bottom-2 -right-2 transform rotate-180 "
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactStatement;
