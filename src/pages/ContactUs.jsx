import React, { useState } from "react";
import ProductMultiSelect from "../components/ProductMultiSelect";
import { fadeIn } from "../Reactbits/motion";
import { motion } from "framer-motion";
const ContactUs = () => {
  const [selectedProducts, setSelectedProducts] = useState([]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <section className="relative h-[70vh] overflow-hidden">
        <img
          src="/gourinexbanner.jpg"
          alt="Sustainability banner"
          className="absolute inset-0 mt-4 md:mt-[5rem] w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 z-10 max-w-4xl">
          <motion.h2
            variants={fadeIn("up", "tween", 0.1, 0.4)}
            initial="hidden"
            animate="show"
            className="text-3xl bg-white text-black p-8 sm:text-4xl md:text-5xl primary-font uppercase lg:text-6xl font-bold mb-2 tracking-tight rounded-md"
          >
            Contact Us
          </motion.h2>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center text-green-800 mb-12">
          Our Offices
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          {/* Address 1 */}
          <div className="bg-white p-6 rounded-xl shadow-md transition-transform duration-300 hover:shadow-lg">
            <h3 className="text-xl secondary-fontfont-semibold text-green-700 mb-4">
              Corporate Office
            </h3>
            <div className="flex items-start mb-4">
              <svg
                className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <p className="text-black">
                201, Rishi Tower 2, A-Wing, Ghertenpada, Near Sant Mira Bai
                Road, WE Highway, Dahisar East, Mumbai - 400068
              </p>
            </div>
            <div className="flex items-center mb-4">
              <svg
                className="w-5 h-5 text-green-600 mr-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <p className="text-black"> +91-9619228682</p>
            </div>
            <div className="flex items-center mb-6">
              <svg
                className="w-5 h-5 text-green-600 mr-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <p className="text-black">info@gourinex-industries.com</p>
            </div>
            <div className="h-64 rounded-lg overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.2338274708184!2d72.8594064747383!3d19.14377744911788!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b61f5f700015%3A0xc684a3012f7e87e3!2sUltima%20Speciality%20Chemicals%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1691144223344!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Ultima Head Office Location"
              ></iframe>
            </div>
          </div>

          {/* Address 2 */}
          <div className="bg-white p-6 rounded-xl shadow-md transition-transform duration-300 hover:shadow-lg">
            <h3 className="text-xl secondary-fontfont-semibold text-green-700 mb-4">
              Factory Address
            </h3>
            <div className="flex items-start mb-4">
              <svg
                className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <p className="text-black">
                Plot no. 2510, Road no. 25, Chemical Zone, Sarigam GIDC, Valsad
                - 396155, Gujarat, India.
              </p>
            </div>
            <div className="flex items-center mb-4">
              <svg
                className="w-5 h-5 text-green-600 mr-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <p className="text-black"> +91-9619228682</p>
            </div>
            <div className="flex items-center mb-6">
              <svg
                className="w-5 h-5 text-green-600 mr-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <p className="text-black">info@gourinex-industries.com</p>
            </div>
            <div className="h-64 rounded-lg overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15070.49175177628!2d72.9291089687309!3d19.16299940505829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b7dd4d946c43%3A0xbb7dceb1aae65406!2sMulund%20West%2C%20Mumbai%2C%20Maharashtra%20400080!5e0!3m2!1sen!2sin!4v1691144849005!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Ultima Registered Office Location"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-xl shadow-md max-w-8xl mx-auto">
          <h3 className="text-2xl secondary-font font-bold text-center text-green-800 mb-8">
            Get In Touch
          </h3>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm secondary-font font-medium text-gray-800 mb-1"
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                />
              </div>
              <div>
                <label
                  htmlFor="company"
                  className="block text-sm secondary-font font-medium text-gray-700 mb-1"
                >
                  Company *
                </label>
                <input
                  type="text"
                  id="company"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                />
              </div>
              <div>
                <label
                  htmlFor="mobile"
                  className="block text-sm secondary-font font-medium text-gray-700 mb-1"
                >
                  Mobile No. *
                </label>
                <input
                  type="tel"
                  id="mobile"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm secondary-font font-medium text-gray-700 mb-1"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="industry"
                className="block text-sm secondary-font font-medium text-gray-700 mb-1"
              >
                Industry *
              </label>
              <select
                id="industry"
                required
                className="w-full px-4 py-2 border text-black border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              >
                <option value="">Select Industry</option>
                <option value="Textile">
                  Textile, Pretreatment & Finishing
                </option>
                <option value="Detergent">
                  Detergent & Cleaning Chemicals
                </option>
                <option value="Manufacturing">
                  Agrochemical Formulation Aids
                </option>
                <option value="Personal">Personal Care & Cosmetic Bases</option>
                <option value="Industrial">
                  Industrial & Institutional Cleaning
                </option>
                <option value="Paints">Paints, Inks & Coatings</option>
                <option value="Water">Water Treatment</option>
                <option value="Oilfield">Oilfield & Lubricant Additives</option>
                <option value="Leather">Leather, Paper & Pulp</option>
              </select>
            </div>

            <div>
              <ProductMultiSelect
                selected={selectedProducts}
                setSelected={setSelectedProducts}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm secondary-font font-medium text-gray-700 mb-1"
              >
                Message *
              </label>
              <textarea
                id="message"
                rows="4"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-green-700 text-white py-3 rounded-md hover:bg-green-800 transition duration-300 font-semibold"
            >
              SEND MESSAGE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
