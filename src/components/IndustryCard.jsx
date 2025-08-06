import React from "react";
import { ChevronRight, ShirtIcon } from "lucide-react";

const IndustryCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="group  flex-col justify-center  max-w-[28rem] 2xl:w-[28rem] lg:w-[23rem] h-auto lg:h-[11rem]  from-gray-100 to-gray-200 hover:from-white hover:to-white border border-gray-200 hover:border-green-900 p-3 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-[1.015] flex items-start gap-4">
      <div className="flex justify-around gap-2.5 items-center mt-1 text-green-900">
        <Icon
          size={40}
          className=" h-[2rem] w-[2rem] md:h-[4rem] md:w-[4rem] lg:w-[4rem] lg:h-[4rem] text-black "
        />
        <h3 className="text-lg md:text-xl mr-2 lg:text-2xl font-semibold text-gray-800 group-hover:text-green-900 transition-colors duration-200">
          {title}
        </h3>
      </div>
      <div className="">
        <p className="text-sm lg:text-xl md:text-lg mr-2 text-gray-600 group-hover:text-gray-800 transition">
          {description}
        </p>
      </div>
      {/* <ChevronRight
        className="text-gray-400 group-hover:text-green-900 transform group-hover:translate-x-1 transition-all duration-200"
        size={20}
      /> */}
    </div>
  );
};

export default IndustryCard;
