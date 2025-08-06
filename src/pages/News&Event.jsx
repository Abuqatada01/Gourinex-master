import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { fadeIn, staggerContainer, textVariant } from "../Reactbits/motion";

const events = [
  {
    title: "Innovation Expo 2025",
    date: "Sep 15, 2025",
    location: "Mumbai, India",
    desc: "Showcasing the latest in specialty chemicals and sustainable solutions.",
    image:
      "https://i.pinimg.com/736x/dc/cf/47/dccf47c2bf129ee8a1c01fa649ae931b.jpg",
  },
  {
    title: "Global Chemical Meet",
    date: "Oct 3, 2025",
    location: "Frankfurt, Germany",
    desc: "A collaborative event with top minds from the chemical industry.",
    image:
      "https://i.pinimg.com/736x/33/da/3e/33da3e3a67dc5bb9d48cf759bc393ab1.jpg",
  },
];

const news = [
  {
    title: "Gourinex Wins Sustainability Award",
    date: "Jul 20, 2025",
    location: "Tokyo, Japan",
    desc: "Recognized globally for our commitment to green chemistry innovation.",
    image:
      "https://i.pinimg.com/736x/ae/03/83/ae0383e3704a5f6dd0334fb42323b7ed.jpg",
  },
  {
    title: "New R&D Lab Inauguration",
    date: "Aug 12, 2025",
    location: "Bangalore, India",
    desc: "Cutting-edge facility aimed at enhancing product research.",
    image:
      "https://i.pinimg.com/736x/2e/76/3a/2e763a2ff9f20c4aeafe71b4f8e9e966.jpg",
  },
];

const NewsEvents = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={staggerContainer(0.1, 0.2)}
      className="max-w-7xl mx-auto px-4 py-20"
    >
      {/* Banner */}
      <motion.div
        variants={fadeIn("down", "spring", 0.2, 0.8)}
        className="rounded-3xl bg-gradient-to-r from-green-600 to-green-600 text-white text-center py-20 px-6 mb-20 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20 bg-[url('/molecule.png')] bg-cover bg-center blur-sm"></div>
        <h1 className="text-5xl font-extrabold z-10 relative tracking-tight drop-shadow-lg">
          News & Events
        </h1>
        <p className="text-lg max-w-2xl mx-auto mt-4 z-10 relative">
          Stay updated with the latest milestones, innovations, and industry
          events by Gourinex.
        </p>
      </motion.div>

      {/* Events Section */}
      <motion.div variants={textVariant(0.2)} className="mb-24">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-green-600">
          Upcoming Events
        </h2>
        <div className="space-y-20">
          {events.map((item, index) => (
            <motion.div
              key={item.title}
              variants={fadeIn("up", "spring", index * 0.2, 0.8)}
              whileHover={{ scale: 1.02 }}
              className={`flex flex-col lg:flex-row ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              } items-center gap-10 rounded-xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 p-6`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full lg:w-1/2 h-80 object-cover rounded-xl"
              />
              <div className="lg:w-1/2 space-y-4">
                <h3 className="text-2xl font-bold text-gray-800">
                  {item.title}
                </h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar size={16} /> {item.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={16} /> {item.location}
                  </span>
                </div>
                <p className="text-gray-600">{item.desc}</p>
                <a
                  href="#"
                  className="text-green-600 font-medium hover:underline text-sm"
                >
                  Learn More →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* News Section */}
      <motion.div variants={textVariant(0.2)}>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-green-600">
          Latest News
        </h2>
        <div className="space-y-20">
          {news.map((item, index) => (
            <motion.div
              key={item.title}
              variants={fadeIn("up", "spring", index * 0.2, 0.8)}
              whileHover={{ scale: 1.02 }}
              className={`flex flex-col lg:flex-row ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              } items-center gap-10 rounded-xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 p-6`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full lg:w-1/2 h-80 object-cover rounded-xl"
              />
              <div className="lg:w-1/2 space-y-4">
                <h3 className="text-2xl font-bold text-gray-800">
                  {item.title}
                </h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar size={16} /> {item.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={16} /> {item.location}
                  </span>
                </div>
                <p className="text-gray-600">{item.desc}</p>
                <a
                  href="#"
                  className="text-green-600 font-medium hover:underline text-sm"
                >
                  Read More →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
};

export default NewsEvents;
