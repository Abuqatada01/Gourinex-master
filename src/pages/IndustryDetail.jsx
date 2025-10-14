import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
<<<<<<< HEAD
import { X, Download, CheckCircle } from "lucide-react";
import industriesData from "../data";
import { fadeIn } from "../Reactbits/motion";

=======
import { X } from "lucide-react";

// Assuming this is your data source
import industriesData from "../data";

// Slugify helper
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

<<<<<<< HEAD
// Modal Component
=======
// Modern Modal Component with Download Functionality
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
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
<<<<<<< HEAD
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
=======
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-lg p-6 max-w-md w-full relative shadow-xl"
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 white-text hover:text-black transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
            <h3 className="text-xl font-bold white-text mb-4">
              {data.name || "TDS Information"}
            </h3>
            <div className="space-y-3 text-sm white-text mb-6">
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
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
<<<<<<< HEAD
              className="w-full flex items-center justify-center gap-2 bg-[#199b9d] text-white py-3 rounded-lg hover:bg-green-800 transition-colors font-medium shadow-md"
            >
              <Download size={18} /> Download TDS
=======
              className="w-full bg-green-700 white-text py-2 rounded-md hover:bg-green-800 transition-colors font-medium"
            >
              Download TDS
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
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
<<<<<<< HEAD
        <p className="text-red-600 font-bold text-2xl secondary-font mb-4">
=======
        <p className="text-red-600 font-bold text-2xl mb-4">
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
          Industry not found.
        </p>
        <Link
          to="/"
<<<<<<< HEAD
          className="text-green-700 underline text-lg secondary-font hover:text-green-800 transition-colors"
        >
          Back To Industries
=======
          className="text-green-700 underline text-lg transition-colors hover:text-green-800"
        >
          Back to Industries
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
        </Link>
      </div>
    );
  }

  const handleShowTDS = (product) => {
    setSelectedProductData(product.tds);
    setShowTDSModal(true);
  };

  return (
<<<<<<< HEAD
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
=======
    <div className="primary-bg w-full min-h-screen white-text font-sans">
      {/* Hero Section */}
      <section className="relative w-full h-72 md:h-96 overflow-hidden">
        <img
          src={"/gourinexbanner.jpg"}
          alt={industry.industry}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <h1 className="white-text text-3xl md:text-5xl font-bold text-center tracking-tight px-4">
            {industry.industry}
          </h1>
        </div>
      </section>

      {/* Description Section */}
      <section className="lg:mx-[5rem] 2xl:mx-[6rem] mx-auto px-3 py-12">
        <p className="white-text text-lg leading-relaxed text-center">
          {industry.description ||
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."}
        </p>
      </section>

      {/* Products Section */}
      <section className=" mx-auto lg:mx-[5rem] 2xl:mx-[6rem] px-4 pb-16">
        <h2 className="text-5xl font-semibold text-center white-text mb-8">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industry.cards.map((card, index) => (
            <motion.div
              key={index}
              className="tertiary-bg rounded-lg shadow-sm border border-gray-100 p-6 flex flex-col justify-between"
              whileHover={{
                y: -4,
                boxShadow:
                  "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)",
              }}
              transition={{ duration: 0.2 }}
            >
              <div>
                <div className="secondary-bg accent-text px-3 py-1 rounded-full text-xs font-semibold inline-block mb-4">
                  {card.category}
                </div>
                <h3 className="text-2xl font-semibold white-text mb-2">
                  {card.name}
                </h3>
                <div className="space-y-2 text-sm white-text">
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
                  className="w-full accent-bg primary-text py-2 rounded-md hover:bg-green-800 transition-colors font-medium"
                >
                  View TDS
                </button>
              </div>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
            </motion.div>
          ))}
        </div>
      </section>

      {/* TDS Modal */}
      <Modal
        show={showTDSModal}
        onClose={() => setShowTDSModal(false)}
<<<<<<< HEAD
        data={selectedProductData || {}}
=======
        data={selectedProductData || industry.clientData}
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
      />
    </div>
  );
};

export default IndustryDetail;
