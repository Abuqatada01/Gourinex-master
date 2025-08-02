import React from "react";
import { ChevronRight } from "lucide-react";

const IndustryCard = ({ title, description }) => {
  return (
    <div className="group bg-gradient-to-br from-gray-100 to-gray-200 hover:from-white hover:to-white border border-gray-200 hover:border-blue-900 rounded-xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-[1.015] flex items-center justify-between">
      <div>
        <h3 className="text-base font-semibold text-gray-800 group-hover:text-blue-900 transition-colors duration-200">
          {title}
        </h3>
        <p className="text-sm mt-1 text-gray-600 group-hover:text-gray-800 transition">
          {description}
        </p>
      </div>
      <ChevronRight
        className="text-gray-400 group-hover:text-blue-900 transform group-hover:translate-x-1 transition-all duration-200"
        size={20}
      />
    </div>
  );
};

export default IndustryCard;
