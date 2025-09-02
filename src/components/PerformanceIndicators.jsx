import React from "react";

const PerformanceIndicators = () => {
  const indicators = [
    {
      parameter: "Recycled Process Water",
      current: "50%",
      target2026: "75%",
      longTerm: "90",
      color: "bg-blue-100",
      textColor: "text-blue-800",
      borderColor: "border-blue-300",
    },
    {
      parameter: "GHG (greenhouse gas) Reduction/MT",
      current: "Baseline",
      target2026: "25%",
      longTerm: "Carbon-neutral by 2035",
      color: "bg-green-100",
      textColor: "text-green-800",
      borderColor: "border-green-300",
    },
    {
      parameter: "Hazardous Waste Reused",
      current: "50%",
      target2026: "75%",
      longTerm: "90",
      color: "bg-amber-100",
      textColor: "text-amber-800",
      borderColor: "border-amber-300",
    },
    {
      parameter: "Training Hrs / Employee",
      current: "10 hrs/year",
      target2026: "16 hrs",
      longTerm: "24 hrs/year",
      color: "bg-purple-100",
      textColor: "text-purple-800",
      borderColor: "border-purple-300",
    },
    {
      parameter: "% Products with SDS",
      current: "92%",
      target2026: "100%",
      longTerm: "Maintain",
      color: "bg-indigo-100",
      textColor: "text-indigo-800",
      borderColor: "border-indigo-300",
    },
    {
      parameter: "Certifications",
      current: "ISO 9001",
      target2026: "ISO 14001",
      longTerm: "SA 8000, ISO 45001",
      color: "bg-pink-100",
      textColor: "text-pink-800",
      borderColor: "border-pink-300",
    },
    {
      parameter: "Biodegradable Products",
      current: "34%",
      target2026: "50%",
      longTerm: "75% by 2030",
      color: "bg-teal-100",
      textColor: "text-teal-800",
      borderColor: "border-teal-300",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-xl">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
        PERFORMANCE INDICATORS & TARGETS
      </h2>
      <p className="text-center text-gray-600 mb-8">
        Sustainability and Progress Metrics (2025-2035)
      </p>

      <div className="rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
                <th className="px-6 py-4 text-left font-bold text-sm secondary-font uppercase tracking-wider">
                  Parameter
                </th>
                <th className="px-6 py-4 text-left font-bold text-sm secondary-font uppercase tracking-wider">
                  Current (2025)
                </th>
                <th className="px-6 py-4 text-left font-bold text-sm secondary-font uppercase tracking-wider">
                  2026 Target
                </th>
                <th className="px-6 py-4 text-left font-bold text-sm secondary-font uppercase tracking-wider">
                  Long-Term Vision
                </th>
              </tr>
            </thead>
            <tbody>
              {indicators.map((indicator, index) => (
                <tr
                  key={index}
                  className={`${indicator.color} ${indicator.textColor} ${indicator.borderColor} border-b transition-all duration-200 hover:scale-[1.01] hover:shadow-md`}
                >
                  <td className="px-6 py-4 font-semibold whitespace-nowrap">
                    {indicator.parameter}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-block py-1 px-3 rounded-full font-bold shadow-sm">
                      {indicator.current}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-block py-1 px-3 rounded-full font-bold shadow-sm">
                      {indicator.target2026}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-block py-1 px-3 rounded-full font-bold shadow-sm">
                      {indicator.longTerm}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PerformanceIndicators;
