import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../Reactbits/motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const ContactUs = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={staggerContainer(0.1, 0.2)}
      className="max-w-7xl mx-auto px-4 py-20"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <motion.h1
          variants={fadeIn("up", "spring", 0.2, 0.8)}
          className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600 mb-4"
        >
          Contact Us
        </motion.h1>
        <motion.p
          variants={fadeIn("up", "spring", 0.4, 0.8)}
          className="text-xl text-gray-600 max-w-3xl mx-auto"
        >
          Get in touch with our team for inquiries, product information, or
          partnership opportunities.
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Company Information */}
        <motion.div
          variants={fadeIn("right", "spring", 0.4, 0.8)}
          className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 shadow-sm"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Lifemo Specialty Chemicals Pvt. Ltd.
          </h2>

          <div className="space-y-6">
            <div className="flex items-start">
              <div className="bg-white p-2 rounded-lg mr-4 shadow-sm">
                <MapPin className="text-blue-600" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">
                  Manufacturer
                </h3>
                <p className="text-gray-600">
                  Foley, LLC Inc., Virginia Tech and Virginia Tech All rights
                  reserved.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-white p-2 rounded-lg mr-4 shadow-sm">
                <Phone className="text-green-600" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Phone</h3>
                <p className="text-gray-600">+1 (555) 123-4567</p>
                <p className="text-gray-600">+1 (555) 987-6543</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-white p-2 rounded-lg mr-4 shadow-sm">
                <Mail className="text-amber-600" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                <p className="text-gray-600">info@lifemo.com</p>
                <p className="text-gray-600">sales@lifemo.com</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-white p-2 rounded-lg mr-4 shadow-sm">
                <Clock className="text-purple-600" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">
                  Business Hours
                </h3>
                <p className="text-gray-600">
                  Monday - Friday: 9:00 AM - 6:00 PM
                </p>
                <p className="text-gray-600">Saturday: 10:00 AM - 2:00 PM</p>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="https://www.lifemo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                www.lifemo.com
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          variants={fadeIn("left", "spring", 0.4, 0.8)}
          className="bg-white rounded-2xl p-8 shadow-md border border-gray-100"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Send Us a Message
          </h2>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="mobile"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Mobile No. <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="industries"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Industries
              </label>
              <select
                id="industries"
                name="industries"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              >
                <option value="">Select your industry</option>
                <option value="pharmaceutical">Pharmaceutical</option>
                <option value="agriculture">Agriculture</option>
                <option value="manufacturing">Manufacturing</option>
                <option value="textile">Textile</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="products"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Product List (Multiple Selection)
              </label>
              <select
                id="products"
                name="products"
                multiple
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition h-auto min-h-[120px]"
              >
                <option value="chemical1">Chemical Product 1</option>
                <option value="chemical2">Chemical Product 2</option>
                <option value="chemical3">Chemical Product 3</option>
                <option value="chemical4">Chemical Product 4</option>
                <option value="chemical5">Chemical Product 5</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">
                Hold Ctrl/Cmd to select multiple products
              </p>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              ></textarea>
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white font-medium py-3 px-6 rounded-lg hover:from-blue-700 hover:to-green-700 transition shadow-md hover:shadow-lg"
              >
                Send Message
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Map Section */}
      <motion.div
        variants={fadeIn("up", "spring", 0.6, 0.8)}
        className="mt-20 rounded-2xl overflow-hidden shadow-xl border border-gray-200"
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215573291234!2d-73.98784492452508!3d40.74844047138972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1623251156834!5m2!1sen!2sus"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="Company Location"
        ></iframe>
      </motion.div>
    </motion.section>
  );
};

export default ContactUs;
