<<<<<<< HEAD
import React, { useState, useEffect } from "react";
import ProductMultiSelect from "../components/ProductMultiSelect";
import { fadeIn } from "../Reactbits/motion";
import { motion } from "framer-motion";
import industriesData from "../data";
// Mock API call to fetch industries data
const fetchIndustriesData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(industriesData);
    }, 500);
  });
};

const ContactUs = () => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [industries, setIndustries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    mobile: "",
    email: "",
    industry: "",
    message: "",
  });

  useEffect(() => {
    const getIndustriesData = async () => {
      try {
        const data = await fetchIndustriesData();
        setIndustries(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching industries data:", error);
        setLoading(false);
      }
    };

    getIndustriesData();
  }, []);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [id]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", { ...formData, selectedProducts });
    alert("Thank you for your message. We'll get back to you soon!");
    // Reset form
    setFormData({
      name: "",
      company: "",
      mobile: "",
      email: "",
      industry: "",
      message: "",
    });
    setSelectedProducts([]);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading industries data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <section className="relative lg:h-[70vh] h-[50vh] overflow-hidden">
        <img
          src="https://i.pinimg.com/736x/d2/d2/1b/d2d21b87133ae942fa5eba830130be0c.jpg"
          alt="Sustainability banner"
          className="absolute inset-0 mt-4 md:mt-[5rem] w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute bottom-4 left-8 lg:left-35 md:bottom-8 md:left-8 z-10 max-w-4xl">
          <motion.h2
            variants={fadeIn("up", "tween", 0.1, 0.4)}
            initial="hidden"
            animate="show"
            className="text-3xl bg-[#1381c4] px-4 pb-4 pt-5 relative text-center text-white  sm:text-4xl md:text-5xl primary-font uppercase lg:text-5xl font-bold mb- tracking-tight rounded-md"
          >
            Contact Us
          </motion.h2>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
          Our Offices
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          {/* Address 1 */}
          <div className="bg-white p-6 rounded-xl shadow-md transition-transform duration-300 hover:shadow-lg">
            <h3 className="text-xl uppercase mb-2 font-bold secondary-font bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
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
                src="https://www.google.com/maps?q=19.251677,72.868651&output=embed"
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
            <h3 className="text-xl font-bold uppercase secondary-font mb-2 bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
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
                src="https://www.google.com/maps?q=20.289552, 72.838088&output=embed"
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
          <h3 className="text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
            Get In Touch
          </h3>
          <form className="space-y-6" onSubmit={handleSubmit}>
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
                  value={formData.name}
                  onChange={handleInputChange}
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
                  value={formData.company}
                  onChange={handleInputChange}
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
                  value={formData.mobile}
                  onChange={handleInputChange}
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
                  value={formData.email}
                  onChange={handleInputChange}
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
                value={formData.industry}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border text-black border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              >
                <option value="">Select Industry</option>
                {industries.map((industry, index) => (
                  <option key={index} value={industry.industry}>
                    {industry.industry}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <ProductMultiSelect
                selected={selectedProducts}
                setSelected={setSelectedProducts}
                industries={industries}
                selectedIndustry={formData.industry}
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
                value={formData.message}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#199b9d] text-white py-3 rounded-md hover:bg-green-800 transition duration-300 font-semibold"
            >
              SEND MESSAGE
            </button>
          </form>
        </div>
      </div>
    </div>
=======
import { useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { fadeIn, staggerContainer } from "../Reactbits/motion";
import CheckboxDropdown from "../components/CheckBoxDropdown";

const ContactUs = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={staggerContainer(0.1, 0.2)}
      className=" w-full  px-4 py-20"
    >
      {/* Header */}
      <div className="text-center  mb-12">
        <motion.h1
          variants={fadeIn("up", "spring", 0.2, 0.8)}
          className="text-4xl md:text-5xl font-bold text-green-800"
        >
          Ultima Speciality Chemicals Pvt. Ltd.
        </motion.h1>
      </div>

      <div className="flex justify-center flex-wrap md:flex-nowrap lg:flex-nowrap w-full items-center gap-6">
        <div className="flex flex-col w-auto lg:w-[45%]  gap-8 ">
          {/* Left: Contact Info */}
          <motion.div
            variants={fadeIn("right", "spring", 0.4, 0.8)}
            className="bg-white border border-gray-300 p-6 rounded-xl shadow-md space-y-6"
          >
            <div className="space-y-2 text-gray-800 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="text-green-600 mt-1" size={18} />
                <p>
                  601, Western Edge-I, 6th floor, Western Express Highway,{" "}
                  <br />
                  Borivali (East), Mumbai 400 066
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-green-600" size={18} />
                <p>022 4080 5200</p>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="text-green-600" size={18} />
                <p>mktg@ultimachem.com</p>
              </div>
            </div>
           </motion.div>

           {/* Right: Form */}
           <motion.div
            variants={fadeIn("left", "spring", 0.4, 0.8)}
            className="bg-white border border-gray-300 p-6 rounded-xl shadow-md space-y-6"
           >
            <motion.div
          variants={fadeIn("up", "spring", 0.6, 0.8)}
          className="mt-1 overflow-hidden md:h-[74vh]  md:w-[32.5rem] lg:h-[82vh] lg:w-[100%] rounded-xl shadow border border-gray-200"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.2338274708184!2d72.8594064747383!3d19.14377744911788!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b61f5f700015%3A0xc684a3012f7e87e3!2sUltima%20Speciality%20Chemicals%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1691144223344!5m2!1sen!2sin"
            width="100%"
            className="h-[20rem] md:h-full lg:w-full lg:h-full "
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="Ultima Location"
          ></iframe>
        </motion.div>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          variants={fadeIn("up", "spring", 0.6, 0.8)}
          className="mt-1 overflow-hidden md:h-[74vh]  md:w-[32.5rem] lg:h-[82vh] lg:w-[45%] rounded-xl shadow border border-gray-200"
        >
          <motion.div
            variants={fadeIn("right", "spring", 0.4, 0.8)}
            className="bg-white border border-gray-300 p-6 rounded-xl shadow-md space-y-6"
          >
            <div className="space-y-2 text-gray-800 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="text-green-700 mt-1" size={18} />
                <p>
                  601, Western Edge-I, 6th floor, Western Express Highway,{" "}
                  <br />
                  Borivali (East), Mumbai 400 066
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-green-600" size={18} />
                <p>022 4080 5200</p>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="text-green-600" size={18} />
                <p>mktg@ultimachem.com</p>
              </div>
            </div>
          </motion.div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.2338274708184!2d72.8594064747383!3d19.14377744911788!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b61f5f700015%3A0xc684a3012f7e87e3!2sUltima%20Speciality%20Chemicals%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1691144223344!5m2!1sen!2sin"
            width="100%"
            className="h-[20rem] md:h-full lg:w-full lg:h-full "
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="Ultima Location"
          ></iframe>
        </motion.div>
      </div>
    </motion.section>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
  );
};

export default ContactUs;
