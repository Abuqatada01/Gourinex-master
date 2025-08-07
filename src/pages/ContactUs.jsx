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
          <motion.form
            variants={fadeIn("left", "spring", 0.4, 0.8)}
            className="bg-white border border-gray-300 p-6 rounded-xl shadow-md space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Name *"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded"
              />
              <input
                type="text"
                placeholder="Company *"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded"
              />
              <input
                type="tel"
                placeholder="Mobile No. *"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded"
              />
              <input
                type="email"
                placeholder="Email *"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded"
              />
            </div>

            {/* Industry Dropdown */}
            <select
              required
              className="w-full px-4 py-2 border border-gray-300 rounded  text-black"
            >
              <option value="">Select Industry</option>
              <option value="Pharmaceutical">Pharmaceutical</option>
              <option value="Agriculture">Agriculture</option>
              <option value="Manufacturing">Manufacturing</option>
              <option value="Textile">Textile</option>
              <option value="Other">Other</option>
            </select>

            {/* Product List Multi-select */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">
                Product List{" "}
              </label>
              <CheckboxDropdown />
            </div>

            {/* Message */}
            <textarea
              rows="4"
              placeholder="MSG *"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded  text-black"
            ></textarea>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-green-700 text-white py-3 rounded hover:bg-green-800 transition duration-300"
            >
              SEND
            </button>
          </motion.form>
        </div>

        {/* Map */}
        <motion.div
          variants={fadeIn("up", "spring", 0.6, 0.8)}
          className="mt-1 overflow-hidden md:h-[74vh]  md:w-[32.5rem] lg:h-[82vh] lg:w-[45%] rounded-xl shadow border border-gray-200"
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
      </div>
    </motion.section>
  );
};

export default ContactUs;
