import React from "react";
import { Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#050C2A] text-white py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left: Logo and Socials */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Sameer Agency</h2>
          <div className="flex space-x-4 mb-4">
            <a href="#" className="hover:text-green-400">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-pink-400">
              <Instagram size={20} />
            </a>
            <a href="#" className="hover:text-green-500">
              <Linkedin size={20} />
            </a>
          </div>
          <p className="text-xs text-gray-400 mt-6">
            © {new Date().getFullYear()} Sameer Agency Chemicals. All rights
            reserved.
          </p>
        </div>

        {/* Middle: Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            {["Products", "Industries", "Sustainability", "R&D", "Career"].map(
              (item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition">
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Right: Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <ul className="text-sm text-gray-300 space-y-2">
            <li>
              Email:{" "}
              <a
                href="mailto:info@Sameer Agency.com"
                className="hover:text-white"
              >
                info@Sameer Agency.com
              </a>
            </li>
            <li>
              Tel:{" "}
              <a href="tel:+912226701488" className="hover:text-white">
                +91 22 2670 1488
              </a>
            </li>
            <li>
              FAX: <span>+91 22 2670 3456</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Links */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-xs text-gray-400 flex flex-col md:flex-row justify-between items-center gap-2">
        <p>Terms & Conditions · Purchase · Sales</p>
        <div className="flex space-x-4">
          <a href="#" className="hover:text-white">
            Disclaimer
          </a>
          <a href="#" className="hover:text-white">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
