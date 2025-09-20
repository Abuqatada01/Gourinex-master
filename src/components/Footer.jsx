import React from "react";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative mt-[7rem] lg:mt-[10rem] bg-black text-white">
      {/* Get in Touch Section - overlapping on black footer */}
      <div className="absolute -top-24 left-1/2 transform -translate-x-1/2 w-[92%] md:w-[90%] bg-[#1381c4] rounded-md shadow-md px-6 py-8 md:py-10 lg:py-12">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center text-center md:text-left gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-5xl primary-font uppercase font-bold mb-2">
              GET IN TOUCH
            </h2>
            <p className="text-sm sm:text-base lg:text-lg secondary-font text-gray-200 max-w-3xl">
              Do you want to know more about our speciality chemicals or how our
              services can help you?
            </p>
          </div>
          <Link
            to="/contact"
            className="mx-auto md:mx-0 bg-white hover:bg-[#199b9d] hover:text-white text-black font-semibold py-2 px-6 rounded transition"
          >
            CONTACT US
          </Link>
        </div>
      </div>

      {/* Spacer for overlap */}
      <div className="pt-36 sm:pt-40 lg:pt-40 md:pt-25" />

      {/* Main Footer */}
      <div className="mx-auto px-6 md:px-12 lg:px-8 xl:px-20">
        {/* Logo */}
        <div className="flex justify-start lg:justify-start mb-8">
          <img
            src="/logowhite.png"
            alt="logo"
            className="h-12 sm:h-14 lg:h-16 object-contain"
          />
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 xl:gap-[10rem] ">
          {/* Corporate Office */}
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-[#1381c4]">
              Corporate Office
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-300">
              201, Rishi Tower 2, A-Wing, Ghertenpada, Near Sant Mira Bai Road,
              WE Highway, Dahisar East, Mumbai - 400068
            </p>
            <p className="mt-2 text-sm sm:text-base">+91-9619228682</p>
            <p className="mt-1 text-sm sm:text-base">
              info@gourinex-industries.com
            </p>
          </div>

          {/* Factory */}
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-[#1381c4]">
              Factory
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-300">
              Plot no. 2510, Road no. 25, Chemical Zone, Sarigam GIDC, Valsad -
              396155, Gujarat, India.
            </p>
            <p className="mt-2 text-sm sm:text-base">+91-9619228682</p>
            <p className="mt-1 text-sm sm:text-base">
              info@gourinex-industries.com
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg sm:text-xl font-semibold text-[#1381c4]">
              Quick Links
            </h4>
            <ul className="space-y-2 mt-2 text-sm sm:text-base text-white">
              {[
                ["Home", "/"],
                ["About Us", "/about-us"],
                ["Industries", "/industry"],
                ["Sustainability", "/sustainability"],
                ["News & Events", "/news-events"],
                ["Contact", "/contact"],
              ].map(([name, link]) => (
                <li key={name}>
                  <Link to={link} className="hover:text-[#199b9d]">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + Socials */}
          <div>
            <h4 className="text-lg sm:text-xl font-semibold text-[#1381c4]">
              Legal
            </h4>
            <ul className="space-y-2 mt-2 text-sm sm:text-base text-white">
              <li>
                <a href="#" className="hover:text-[#199b9d]">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#199b9d]">
                  Terms of Service
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <h4 className="font-semibold mb-2 text-[#1381c4]">Follow Us</h4>
              <div className="flex space-x-4  lg:justify-start">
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
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 py-4 text-center text-xs sm:text-sm text-gray-400 mt-5">
        <a href="https://www.greensmedia.co.in">
          ©2025 Gourinex. All Rights Reserved. Designed By Greens Media
        </a>
      </div>
    </footer>
  );
};

export default Footer;
