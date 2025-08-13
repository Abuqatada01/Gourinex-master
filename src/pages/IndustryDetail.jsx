import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// Assuming this is your data source
import industriesData from "../data";

// Slugify helper
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Modern Modal Component with Download Functionality
const Modal = ({ show, onClose, data }) => {
  const handleDownload = () => {
    if (data.fileLink) {
      window.open(data.fileLink, "_blank");
    } else {
      alert("No TDS file available for this product.");
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-lg p-6 max-w-md w-full relative shadow-xl"
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-500 hover:text-black transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              {data.name || "TDS Information"}
            </h3>
            <div className="space-y-3 text-sm text-gray-700 mb-6">
              <p>
                <strong>Companies:</strong> {data.companies || "N/A"}
              </p>
              <p>
                <strong>Email:</strong> {data.email || "N/A"}
              </p>
              <p>
                <strong>Number:</strong> {data.number || "N/A"}
              </p>
            </div>
            <button
              onClick={handleDownload}
              className="w-full bg-green-700 text-white py-2 rounded-md hover:bg-green-800 transition-colors font-medium"
            >
              Download TDS
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const IndustryDetail = () => {
  const { slug } = useParams();
  const [showTDSModal, setShowTDSModal] = useState(false);
  const [selectedProductData, setSelectedProductData] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const industry = industriesData.find((ind) => slugify(ind.industry) === slug);

  if (!industry) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-red-600 font-bold text-2xl mb-4">
          Industry not found.
        </p>
        <Link
          to="/"
          className="text-green-700 underline text-lg transition-colors hover:text-green-800"
        >
          Back to Industries
        </Link>
      </div>
    );
  }

  const handleShowTDS = (product) => {
    setSelectedProductData(product.tds);
    setShowTDSModal(true);
  };

  return (
    <div className="bg-gray-50 w-full min-h-screen text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="relative w-full h-72 md:h-96 overflow-hidden">
        <img
          src={"/gourinexbanner.jpg"}
          alt={industry.industry}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <h1 className="text-white text-3xl md:text-5xl font-bold text-center tracking-tight px-4">
            {industry.industry}
          </h1>
        </div>
      </section>

      {/* Description Section */}
      <section className="lg:mx-[5rem] 2xl:mx-[6rem] mx-auto px-3 py-12">
        <p className="text-gray-700 text-lg leading-relaxed text-center">
          {industry.description ||
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."}
        </p>
      </section>

      {/* Products Section */}
      <section className=" mx-auto lg:mx-[5rem] 2xl:mx-[6rem] px-4 pb-16">
        <h2 className="text-5xl font-semibold text-center text-gray-800 mb-8">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industry.cards.map((card, index) => (
            <motion.div
              key={index}
              className="bg-[#F5F8F6] rounded-lg shadow-sm border border-gray-100 p-6 flex flex-col justify-between"
              whileHover={{
                y: -4,
                boxShadow:
                  "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)",
              }}
              transition={{ duration: 0.2 }}
            >
              <div>
                <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold inline-block mb-4">
                  {card.category}
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                  {card.name}
                </h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p className="text-md lg:text-lg ">
                    <strong>Formula:</strong> {card.formula}
                  </p>
                  <p className=" text-md lg:text-lg ">
                    <strong>Details:</strong> {card.productDetails}
                  </p>
                </div>
              </div>
              <div className="mt-6">
                <button
                  onClick={() => handleShowTDS(card)}
                  className="w-full bg-green-900 text-white py-2 rounded-md hover:bg-green-800 transition-colors font-medium"
                >
                  View TDS
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TDS Modal */}
      <Modal
        show={showTDSModal}
        onClose={() => setShowTDSModal(false)}
        data={selectedProductData || industry.clientData}
      />
    </div>
  );
};

export default IndustryDetail;
