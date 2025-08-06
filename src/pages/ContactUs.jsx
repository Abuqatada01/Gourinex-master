import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../Reactbits/motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useEffect } from "react";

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
      className="max-w-7xl mx-auto px-4 py-20"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <motion.h1
          variants={fadeIn("up", "spring", 0.2, 0.8)}
          className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-sky-400"
        >
          Contact Us
        </motion.h1>
        <motion.p
          variants={fadeIn("up", "spring", 0.4, 0.8)}
          className="text-lg text-gray-600 max-w-3xl mx-auto mt-4"
        >
          We'd love to hear from you. Reach out with any inquiries or
          collaborations.
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Info */}
        <motion.div
          variants={fadeIn("right", "spring", 0.4, 0.8)}
          className="bg-gradient-to-br from-white via-green-50 to-sky-100 rounded-2xl p-8 shadow-xl border-white"
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Gourinex Chemicals Pvt. Ltd.
          </h2>

          <div className="space-y-6 text-sm text-gray-700">
            <div className="flex items-start">
              <MapPin className="text-green-600 mr-4 mt-1" size={20} />
              <div>
                <p className="font-medium mb-1">Manufacturer</p>
                <p>Foley, LLC Inc., Virginia Tech</p>
              </div>
            </div>

            <div className="flex items-start">
              <Phone className="text-green-600 mr-4 mt-1" size={20} />
              <div>
                <p className="font-medium mb-1">Phone</p>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex items-start">
              <Mail className="text-green-600 mr-4 mt-1" size={20} />
              <div>
                <p className="font-medium mb-1">Email</p>
                <p>info@lifemo.com</p>
              </div>
            </div>

            <div className="flex items-start">
              <Clock className="text-green-600 mr-4 mt-1" size={20} />
              <div>
                <p className="font-medium mb-1">Business Hours</p>
                <p>Mon–Fri: 9:00 AM – 6:00 PM</p>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="https://www.lifemo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-700 hover:underline font-medium"
              >
                www.lifemo.com
              </a>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          variants={fadeIn("left", "spring", 0.4, 0.8)}
          className="bg-white rounded-2xl p-8 shadow-xl border border-green-100"
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Send Us a Message
          </h2>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="w-full mt-1 px-4 py-3 border rounded-lg shadow-sm border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Company
                </label>
                <input
                  type="text"
                  className="w-full mt-1 px-4 py-3 border rounded-lg shadow-sm border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Mobile <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  className="w-full mt-1 px-4 py-3 border rounded-lg shadow-sm border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  className="w-full mt-1 px-4 py-3 border rounded-lg shadow-sm border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Industry
              </label>
              <select className="w-full mt-1 px-4 py-3 border rounded-lg shadow-sm border-gray-300 focus:ring-2 focus:ring-green-500 outline-none">
                <option value="">Select your industry</option>
                <option>Pharmaceutical</option>
                <option>Agriculture</option>
                <option>Manufacturing</option>
                <option>Textile</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">
                Product <span className="text-red-500">*</span>
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  "Chemical Product 1",
                  "Chemical Product 2",
                  "Chemical Product 3",
                  "Chemical Product 4",
                  "Chemical Product 5",
                ].map((product, index) => (
                  <label
                    key={index}
                    className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name="products"
                      value={product}
                      className="accent-green-600"
                      required={index === 0} // Makes at least one required
                    />
                    {product}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                rows="4"
                required
                className="w-full mt-1 px-4 py-3 border rounded-lg shadow-sm border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-600 to-sky-500 text-white py-3 rounded-lg font-medium hover:from-green-700 hover:to-sky-600 transition-shadow shadow-md hover:shadow-lg"
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </div>

      {/* Map */}
      <motion.div
        variants={fadeIn("up", "spring", 0.6, 0.8)}
        className="mt-20 rounded-2xl overflow-hidden shadow-xl border border-green-100"
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.6706433452544!2d72.91643777512774!3d19.122217550694996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c7e225e8e13f%3A0xf48e67bb8f2dfccc!2sEmbassy%20247%20Park%2C%20Tower%20C%2C%20LBS%20Marg%2C%20Vikhroli%20West%2C%20Mumbai%2C%20Maharashtra%20400083!5e0!3m2!1sen!2sin!4v1692532298897!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          title="Company Location"
        ></iframe>
      </motion.div>
    </motion.section>
  );
};

export default ContactUs;
