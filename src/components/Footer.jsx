import React from "react";
import { Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white flex flex-col justify-center items-center ">
      {/* Get in Touch Section */}
      <div className="bg-gray-700  text-white px-6 py-12 w-[90%] ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div>
            <h2 className="text-3xl font-bold mb-2">GET IN TOUCH</h2>
            <p className="text-sm text-gray-200 max-w-xl">
              Do you want to know more about our innovative, proprietary
              technologies or how our services can help you?
            </p>
          </div>
          <a
            href="#"
            className="mt-6 md:mt-0 bg-green-400 hover:bg-green-500 text-black font-semibold py-2 px-6 rounded transition"
          >
            CONTACT US
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="px-6 py-12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Logo & Address */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold text-blue-300">GOURINEX</h2>
          <p className="mt-2 text-sm">
            4th Floor, Tower C, Embassy 247 Park, Gandhi Nagar, Vikhroli West,
            Mumbai 400083, Maharashtra, India
          </p>
          <p className="mt-2 text-sm">+91-9876543210</p>
          <p className="mt-1 text-sm">abc@gmail.com</p>
          <div className="mt-4">
            <h4 className="font-semibold mb-2">FOLLOW US AT</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-500">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-pink-500">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-blue-300">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Columns */}
        <div>
          <h4 className="font-bold mb-3">COMPANY</h4>
          <ul className="space-y-1 text-sm text-gray-400">
            <li>
              <a href="#" className="hover:text-white">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-3">CORE</h4>
          <ul className="space-y-1 text-sm text-gray-400">
            <li>
              <a href="#" className="hover:text-white">
                Updates
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Events
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-3">LEGAL</h4>
          <ul className="space-y-1 text-sm text-gray-400">
            <li>
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-500">
        ©2025 Gourinex. All Rights Reserved. Designed By Greens Media
      </div>
    </footer>
  );
};

export default Footer;
