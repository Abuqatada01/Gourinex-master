import React from "react";
<<<<<<< HEAD
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const IndustryCard = ({
  icon: Icon,
  title,
  description,
  img,
  iconColor = "white",
}) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2, // smoother trigger
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative w-[22rem] lg:w-[25rem] h-[14rem] lg:h-[15rem] rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-transform duration-300 flex items-center justify-center text-center group"
    >
      {inView && (
        <Link
          to={`/industry/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
          className="block w-full h-full"
        >
          {/* Background Image */}
          {img && (
            <motion.img
              src={img}
              alt={title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          )}

          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/50"
            whileHover={{ backgroundColor: "rgba(37, 99, 235, 0.8)" }} // blue-600/80
            transition={{ duration: 0.3 }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center p-6 h-full gap-3">
            {Icon && (
              <div className="w-12 h-12 lg:h-16 lg:w-16 p-2 border border-white flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <Icon
                  className="w-6 h-6 lg:h-10 lg:w-10"
                  stroke="none"
                  fill={iconColor}
                />
              </div>
            )}
            <h3 className="text-2xl secondary-font lg:text-3xl font-bold text-white drop-shadow-lg">
              {title}
            </h3>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.1 }}
              className="text-white text-sm secondary-font mt-2"
            >
              {description}
            </motion.p>
          </div>
        </Link>
      )}
    </motion.div>
=======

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
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
  );
};

export default IndustryCard;
