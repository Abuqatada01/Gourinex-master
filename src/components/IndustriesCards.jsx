import React from "react";
import { Link } from "react-router-dom";
import industriesData from "../data";

const IndustriesCards = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-12">
        Industry Products
      </h1>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {industriesData.map((industry, index) => (
          <Link to={`/industry/${index}`} key={index}>
            <div className="bg-white border border-gray-200 shadow-md rounded-2xl p-6 hover:shadow-lg transition duration-300 flex flex-col cursor-pointer">
<<<<<<< HEAD
              <h2 className="text-2xl secondary-font font-semibold mb-4 text-green-700">
=======
              <h2 className="text-2xl font-semibold mb-4 text-green-700">
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
                {industry.industry}
              </h2>

              <div className="space-y-3 flex-1">
                <p>
                  <strong>Name:</strong> {industry.card.name}
                </p>
                <p className="truncate">
                  <strong>Formula:</strong> {industry.card.formula}
                </p>
                <p className="truncate">
                  <strong>Product Details:</strong>{" "}
                  {industry.card.productDetails}
                </p>
              </div>

              <div className="mt-6 text-green-700 font-semibold underline">
                View Details →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default IndustriesCards;
