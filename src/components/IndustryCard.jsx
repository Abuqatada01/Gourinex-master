import React from "react";
import { Link } from "react-router-dom";

const IndustryCard = ({
  icon: Icon,
  title,
  description,
  img,
  iconColor = "white",
}) => {
  return (
    <div className="relative w-[22rem] lg:w-[25rem] h-[14rem] lg:h-[15rem] rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition flex items-center justify-center text-center group">
      {/* Background Image with Blur */}
      <Link
        to={`/industry/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
        className="block hover:text-blue-900 transition px-2 py-1"
        onClick={() => setIsIndustryOpen(false)}
      >
        {img && (
          <div
            className="absolute inset-0 bg-cover bg-center filter blur-[3px] bg-black/5 scale-110"
            style={{ backgroundImage: `url(${img})` }}
          />
        )}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Default Content (icon + title) */}
        <div className="relative z-10 p-6 flex flex-col items-center justify-center gap-3 transition-opacity duration-300 group-hover:opacity-0">
          {Icon && (
            <div className="w-12 h-12 lg:h-16 lg:w-16 p-2 border border-white flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <Icon
                className="w-6 h-6 lg:h-10 lg:w-10"
                stroke="none"
                fill={iconColor}
              />
            </div>
          )}
          <h3 className="text-2xl lg:text-3xl font-bold text-white drop-shadow-lg">
            {title}
          </h3>
        </div>

        {/* Hover Content (description only) */}
        <div className="absolute inset-0 flex items-center justify-center bg-blue-600/90 text-white px-6 text-lg font-medium opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {description}
        </div>
      </Link>
    </div>
  );
};

export default IndustryCard;
