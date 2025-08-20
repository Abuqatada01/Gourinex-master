import React from "react";

const IndustryCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="bg-[#35503a] border-[0.25px] border-[#e9e9e984] rounded-2xl p-6 flex flex-col gap-4 shadow-md hover:shadow-lg transition">
      {/* Icon */}
      <div className="w-12 h-12 lg:h-16 lg:w-16 p-2 bg-[#EFF3DF] flex items-center justify-center rounded-full ">
        <Icon className="w-6 h-6 lg:h-12 lg:w-12 text-[#1e3523]" />
      </div>

      {/* Title */}
      <h3 className="text-xl lg:text-2xl font-semibold text-[#EFF3DF]">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm lg:text-lg text-gray-200">{description}</p>
    </div>
  );
};

export default IndustryCard;
