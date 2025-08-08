import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import industriesData from "../data";
import { X } from "lucide-react";

// Slugify helper
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const IndustryDetail = () => {
  const { slug } = useParams();
  const [showClientPopup, setShowClientPopup] = useState(false);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const industry = industriesData.find((ind) => slugify(ind.industry) === slug);

  if (!industry) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-red-600 font-bold text-xl">Industry not found.</p>
        <Link to="/" className="text-green-700 underline mt-4 block">
          Back to Industries
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full mb-40">
      {/* Hero Image */}
      <div className="w-full h-64 md:h-96 overflow-hidden mb-6">
        <img
          src={industry.image || "/Sameer Agencybanner.jpg"}
          alt={industry.industry}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Description */}
      <div className="max-w-5xl mx-auto px-4 mb-10 text-center">
        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repellat
          voluptate eaque vel nulla debitis pariatur autem, obcaecati architecto
          sint voluptates quaerat possimus placeat ipsum cum facilis voluptatum
          optio esse quos. Lorem ipsum dolor sit amet consectetur adipisicing
          elit. Obcaecati enim minima dolores quis odio incidunt, ipsam omnis
          debitis laudantium corrupti molestias esse cum ex neque adipisci nihil
          sunt. Ab, dolores.
        </p>
      </div>

      {/* Cards & Button */}
      <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row gap-8 mb-16">
        {/* Card */}
        <div className="flex-1 bg-gray-100 rounded-xl p-6 relative shadow">
          <div className="absolute top-0 left-0 right-0 bg-gray-200 rounded-t-xl text-center py-2 font-semibold">
            {industry.industry}
          </div>
          <div className="mt-10 space-y-3 text-sm md:text-base">
            <p>
              <strong>Name:</strong> {industry.card.name}
            </p>
            <p>
              <strong>Formula:</strong> {industry.card.formula}
            </p>
            <p>
              <strong>Product Details:</strong> {industry.card.productDetails}
            </p>
            <p>
              <strong>Benefits:</strong> {industry.card.benefits}
            </p>
          </div>

          <div className="mt-8">
            <button
              onClick={() => setShowClientPopup(true)}
              className="inline-block bg-green-700 text-white py-2 px-6 rounded hover:bg-green-800 transition"
            >
              Show TDS
            </button>
          </div>
        </div>
      </div>

      {/* Client Data Popup */}
      {showClientPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-lg p-6 max-w-lg w-full relative shadow-xl animate-fadeIn">
            <button
              onClick={() => setShowClientPopup(false)}
              className="absolute top-3 right-3 text-gray-600 hover:text-red-600"
            >
              <X size={24} />
            </button>
            <h3 className="text-xl font-bold mb-4 text-green-800">
              Client Data
            </h3>
            <div className="space-y-3 text-sm md:text-base text-gray-800">
              <p>
                <strong>Name:</strong> {industry.clientData.name || "N/A"}
              </p>
              <p>
                <strong>Companies:</strong>{" "}
                {industry.clientData.companies || "N/A"}
              </p>
              <p>
                <strong>Email:</strong> {industry.clientData.email || "N/A"}
              </p>
              <p>
                <strong>Number:</strong> {industry.clientData.number || "N/A"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IndustryDetail;
