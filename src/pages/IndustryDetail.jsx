import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, CheckCircle } from "lucide-react";
import industriesData from "../data";
import { fadeIn } from "../Reactbits/motion";

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Modal Component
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
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl p-8 max-w-lg w-full relative shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
            <h3 className="text-2xl secondary-font font-bold text-gray-900 mb-4">
              {data.name || "TDS Information"}
            </h3>
            <div className="space-y-2 text-gray-700 mb-6 text-sm secondary-font">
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
              className="w-full flex items-center justify-center gap-2 bg-[#199b9d] text-white py-3 rounded-lg hover:bg-green-800 transition-colors font-medium shadow-md"
            >
              <Download size={18} /> Download TDS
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
        <p className="text-red-600 font-bold text-2xl secondary-font mb-4">
          Industry not found.
        </p>
        <Link
          to="/"
          className="text-green-700 underline text-lg secondary-font hover:text-green-800 transition-colors"
        >
          Back To Industries
        </Link>
      </div>
    );
  }

  const handleShowTDS = (product) => {
    setSelectedProductData(product.tds);
    setShowTDSModal(true);
  };

  return (
    <div className="primary-bg w-full min-h-screen font-sans">
      {/* Hero Section  */}
      <section className="relative lg:h-[70vh] h-[50vh] overflow-hidden">
        <img
          src={industry.img}
          alt="Industry banner"
          className="absolute inset-0 mt-4 md:mt-[5rem] w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40"></div>
        <div className="absolute bottom-4 left-8 lg:left-35 md:bottom-8 md:left-8 z-10 max-w-4xl">
          <motion.h2
            variants={fadeIn("up", "tween", 0.1, 0.4)}
            initial="hidden"
            animate="show"
            className="text-xl bg-[#1381c4] px-4 pb-4 pt-5 relative text-center text-white  sm:text-4xl md:text-5xl primary-font uppercase lg:text-5xl font-bold mb- tracking-tight rounded-md"
          >
            {industry.industry}
          </motion.h2>
        </div>
      </section>

      {/* Description */}
      <section className="lg:mx-[5rem] 2xl:mx-[6rem] mx-auto px-4 py-12">
        <motion.div
          variants={fadeIn("up", "tween", 0.1, 0.4)}
          initial="hidden"
          animate="show"
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-10 text-center shadow-lg"
        >
          <p className="text-lg secondary-font text-left lg:text-center leading-relaxed text-gray-800">
            {industry.description}
          </p>
        </motion.div>
      </section>

      {/* Products */}
      <section className="mx-auto lg:mx-[5rem] 2xl:mx-[6rem] px-4 pb-16">
        <h2 className="text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industry.cards.map((card, index) => (
            <motion.div
              key={index}
              className="rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between shadow-md hover:shadow-2xl hover:bg-white/10 transition-all"
              whileHover={{ y: -6 }}
            >
              <div>
                <div className="inline-block bg-[#199b9d] text-white px-3 py-1 lg:text-lg rounded-full text-xs font-semibold mb-4">
                  {card.name}
                </div>

                <p className="text-sm -mt-3 secondary-font font-semibold sm:font-bold text-black mb-2">
                  {card.formula}
                </p>
                <p className="text-sm secondary-font text-gray-800 mb-4">
                  {card.productDetails}
                </p>
                {card.benefits && (
                  <ul className="space-y-1 mb-4">
                    <p className="text-black text-sm secondary-font -mb-[1.5px] font-bold">
                      {" "}
                      <span className="font-semibold">Benefits:</span>
                    </p>
                    {card.benefits.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-gray-800 text-sm secondary-font"
                      >
                        <CheckCircle size={14} className="text-[#199b9d] " />{" "}
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <button
                onClick={() => handleShowTDS(card)}
                className="mt-auto bg-[#199b9d] text-white py-2 rounded-lg hover:bg-[#1381c4] transition-colors font-medium w-full"
              >
                View TDS
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TDS Modal */}
      <Modal
        show={showTDSModal}
        onClose={() => setShowTDSModal(false)}
        data={selectedProductData || {}}
      />
    </div>
  );
};

export default IndustryDetail;
