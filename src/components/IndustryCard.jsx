import React from "react";

const IndustryCard = ({ icon: Icon, title, description, img, iconColor = "white" }) => {
  return (
    <div
      className="relative w-[22rem] lg:w-[25rem] h-[14rem] lg:h-[15rem] rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition flex items-center justify-center text-center"
    >
      {/* Background Image with Blur */}
      {img && (
        <div
          className="absolute inset-0 bg-cover bg-center filter blur-[3px] bg-black/5 scale-110"
          style={{ backgroundImage: `url(${img})` }}
        />
      )}

      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 p-6 flex flex-col items-center justify-center gap-3">
        {/* Icon */}
        {Icon && (
          <div className="w-12 h-12 lg:h-16 lg:w-16 p-2 border border-white flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
            <Icon 
              className={`w-6 h-6 lg:h-10 lg:w-10`} 
              stroke="none" 
              fill={iconColor} 
            />
          </div>
        )}

        {/* Title */}
        <h3 className="text-2xl lg:text-3xl font-bold text-white drop-shadow-lg">
          {title}
        </h3>

        {/* Description */}
        <p className="text-md lg:text-lg text-gray-200 drop-shadow-md">
          {description}
        </p>
      </div>
    </div>
  );
};

export default IndustryCard;
