import React from "react";

const IndustryCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="white-bg glass-div border-[0.25px] w-[22rem] lg:w-[25rem] h-[12rem] lg:h-[16rem] border-[#e9e9e984] rounded-2xl p-6 flex flex-col gap-2 shadow-md hover:shadow-lg transition">
      {/* Icon */}
      <div className="w-12 h-12 lg:h-16 lg:w-16 p-2 accent-bg flex items-center justify-center rounded-full ">
        <Icon className="w-6 h-6 lg:h-12 lg:w-12 primary-text" />
      </div>

      {/* Title */}
      <h3 className="text-xl lg:text-2xl font-semibold primary-text ">
        {title}
      </h3>

      {/* Description */}
      <p className="text-md lg:text-xl primary-text">{description}</p>
    </div>
  );
};

export default IndustryCard;
