import React from "react";

const PerformanceIndicators = () => {
  const indicators = [
    {
      parameter: "Recycled Process Water",
      current: "50%",
      target2026: "75%",
      longTerm: "90%",
      color: "bg-blue-50",
      textColor: "text-blue-900",
      borderColor: "border-blue-200",
    },
    {
      parameter: "GHG (greenhouse gas) Reduction/MT",
      current: "Baseline",
      target2026: "25%",
      longTerm: "Carbon-neutral by 2035",
      color: "bg-green-50",
      textColor: "text-green-900",
      borderColor: "border-green-200",
    },
    {
      parameter: "Hazardous Waste Reused",
      current: "50%",
      target2026: "75%",
      longTerm: "90%",
      color: "bg-amber-50",
      textColor: "text-amber-900",
      borderColor: "border-amber-200",
    },
    {
      parameter: "Training Hrs / Employee",
      current: "10 hrs/year",
      target2026: "16 hrs",
      longTerm: "24 hrs/year",
      color: "bg-purple-50",
      textColor: "text-purple-900",
      borderColor: "border-purple-200",
    },
    {
      parameter: "% Products with SDS",
      current: "92%",
      target2026: "100%",
      longTerm: "Maintain",
      color: "bg-indigo-50",
      textColor: "text-indigo-900",
      borderColor: "border-indigo-200",
    },
    {
      parameter: "Certifications",
      current: "ISO 9001",
      target2026: "ISO 14001",
      longTerm: "SA 8000, ISO 45001",
      color: "bg-pink-50",
      textColor: "text-pink-900",
      borderColor: "border-pink-200",
    },
    {
      parameter: "Biodegradable Products",
      current: "34%",
      target2026: "50%",
      longTerm: "75% by 2030",
      color: "bg-teal-50",
      textColor: "text-teal-900",
      borderColor: "border-teal-200",
    },
  ];

  return (
    <div className="w-full px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-3 bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
          PERFORMANCE INDICATORS & TARGETS
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Sustainability and Progress Metrics (2025–2035)
        </p>

        <div className="rounded-xl shadow-md border border-gray-200 overflow-hidden h-full sm:h-full md:h-auto lg:h-auto">
          {/* keeps the table centered but scrollable on very small screens */}
          <div className="overflow-x-auto sm:overflow-x-auto md:overflow-x-visible lg:overflow-x-visible">
            <table className="w-full table-fixed sm:table-fixed md:table-auto lg:table-auto">
              <colgroup>
                <col className="w-[40%] sm:w-[40%] md:w-[30%] lg:w-[25%]" />
                <col className="w-[25%] sm:w-[40%] md:w-[25%] lg:w-[25%]" />
                <col className="w-[20%] sm:w-[20%] md:w-[20%] lg:w-[20%]" />
                <col className="w-[37%] sm:w-[30%] md:w-[25%] lg:w-[30%]" />
              </colgroup>

              <thead>
                <tr className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
                  <th className="px-4 sm:px-6 py-3 sm:py-4 text-left font-bold text-xs sm:text-sm uppercase tracking-wider">
                    Parameter
                  </th>
                  <th className="px-4 sm:px-6 py-3 sm:py-4 text-left font-bold text-xs sm:text-sm uppercase tracking-wider">
                    Current (2025)
                  </th>
                  <th className="px-4 sm:px-6 py-3 sm:py-4 text-left font-bold text-xs sm:text-sm uppercase tracking-wider">
                    2026 Target
                  </th>
                  <th className="px-4 sm:px-6 py-3 sm:py-4 text-left font-bold text-xs sm:text-sm uppercase tracking-wider">
                    Long-Term Vision
                  </th>
                </tr>
              </thead>

              <tbody>
                {indicators.map((indicator, i) => (
                  <tr
                    key={i}
                    className={`${indicator.color} ${indicator.textColor} ${indicator.borderColor} border-b transition-colors duration-200 hover:bg-white/60`}
                  >
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm lg:text-lg font-semibold break-words">
                      {indicator.parameter}
                    </td>

                    {/* keep badges, but allow wrapping to prevent overflow */}
                    <td className="px-4 sm:px-6 py-3 sm:py-4 align-top">
                      <span className="inline-block text-xs sm:text-sm lg:text-lg py-1 px-2 sm:px-3 rounded-full font-bold shadow-sm bg-white/70">
                        {indicator.current}
                      </span>
                    </td>

                    <td className="px-4 sm:px-6 py-3 sm:py-4 align-top">
                      <span className="inline-block text-xs sm:text-sm lg:text-lg py-1 px-2 sm:px-3 rounded-full font-bold shadow-sm bg-white/70">
                        {indicator.target2026}
                      </span>
                    </td>

                    <td className="px-4 sm:px-6 py-3 sm:py-4 break-words">
                      <span className="inline-block text-xs sm:text-sm lg:text-lg py-1 px-2 sm:px-3 rounded-full font-bold shadow-sm bg-white/70">
                        {indicator.longTerm}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* subtle center helper for ultra-wide screens */}
        {/* <div className="mt-2 text-center text-xs text-gray-400">
          Table width capped at 7xl for perfect centering.
        </div> */}
      </div>
    </div>
  );
};

export default PerformanceIndicators;
