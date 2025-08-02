import React from "react";
import { Link } from "react-router-dom";

const Sustainability = () => {
  const data = [
    {
      title: "Eco-Friendly Materials",
      description:
        "We promote sustainable sourcing and usage of raw materials that reduce environmental impact.",
      image:
        "https://tse3.mm.bing.net/th/id/OIP.Cj4KJVdMJOdUB5nubSnSiQHaE7?pid=Api&P=0&h=180",
    },
    {
      title: "Energy Efficiency",
      description:
        "Our production lines are optimized for energy conservation and low emissions.",
      image:
        "https://tse4.mm.bing.net/th/id/OIP.2Ayncn2k7VSvl1zFhRGlXwHaE8?pid=Api&P=0&h=180",
    },
    {
      title: "Waste Management",
      description:
        "We follow strict protocols to minimize and recycle waste across our facilities.",
      image:
        "https://tse2.mm.bing.net/th/id/OIP.1zEUBvWN4vtlX8tMawq-uQHaE8?pid=Api&P=0&h=180",
    },
    {
      title: "Green Innovation",
      description:
        "We invest in green R&D to create chemical solutions for a cleaner planet.",
      image:
        "https://tse1.mm.bing.net/th/id/OIP.LfSHk2UN43MHt_FCzpYUMAHaE7?pid=Api&P=0&h=180",
    },
  ];

  return (
    <section id="sustainability" className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center text-blue-900 mb-10">
        Sustainability
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((item, index) => (
          <Link to="/sustainability">
            <div
              key={index}
              className="relative group bg-white rounded-xl p-4 shadow transition duration-300 hover:shadow-xl overflow-hidden"
            >
              {/* Glow border effect */}
              <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-blue-700 group-hover:shadow-[0_0_15px_3px_rgba(30,64,175,0.4)] transition-all duration-300 pointer-events-none"></div>

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-40 object-cover rounded-lg mb-4 group-hover:scale-[1.02] transition-transform duration-300"
              />
              <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4">{item.description}</p>
              <button className="mt-auto px-4 py-1.5 text-sm rounded-full bg-blue-900 text-white hover:bg-blue-800 transition">
                Know more
              </button>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Sustainability;
