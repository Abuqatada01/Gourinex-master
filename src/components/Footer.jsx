import React from "react";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative mt-[7rem] lg:mt-[10rem] bg-black text-white">
      {/* Get in Touch Section - overlapping on black footer */}{" "}
      <div className="absolute lg:py-[3.25rem] lg:px-[2rem] mt-4 -top-24 left-1/2 transform -translate-x-1/2 w-[90%] lg:h-[12rem] bg-[#1381c4] px-6 py-10 md:py-12 lg:my-0 rounded-sm shadow-md">
        {" "}
        <div className=" mx-auto flex md:flex-row lg:justify-around items-center text-center md:text-left">
          {" "}
          <div>
            {" "}
            <h2 className="text-3xl lg:text-5xl primary-font uppercase font-bold mb-2">
              {" "}
              GET IN TOUCH{" "}
            </h2>{" "}
            <p className="text-sm secondary-font lg:text-lg secondary-font text-gray-200 max-w-4xl">
              {" "}
              Do you want to know more about our speciality chemicals or how our
              services can help you ?{" "}
            </p>{" "}
          </div>{" "}
          <Link
            to="/contact"
            className="mt-6 md:mt-0 bg-white hover:bg-[#199b9d] hover:text-white text-black font-semibold py-2 px-6 rounded transition"
          >
            {" "}
            CONTACT US{" "}
          </Link>{" "}
        </div>{" "}
      </div>{" "}
      {/* Spacer for overlap */} <div className="pt-32" />
      {/* Main Footer */}
      <div className="mx-auto px-6 lg:px-[7rem] ">
        {/* Logo */}
        <div className="flex justify-center items-center lg:justify-between mb-4">
          <img
            src="/gourinexlogo.png"
            alt="logo"
            className="h-auto w-35 object-contain"
          />
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-[16rem] ">
          {/* Corporate Office */}
          <div>
            <h2 className="text-xl font-semibold text-[#1381c4]">
              Corporate Office
            </h2>
            <p className="mt-2 text-sm text-gray-300">
              201, Rishi Tower 2, A-Wing, Ghertenpada, Near Sant Mira Bai Road,
              WE Highway, Dahisar East, Mumbai - 400068
            </p>
            <p className="mt-2 text-sm">+91-9619228682</p>
            <p className="mt-1 text-sm">info@gourinex-industries.com</p>
          </div>

          {/* Factory */}
          <div>
            <h2 className="text-xl font-semibold text-[#1381c4]">Factory</h2>
            <p className="mt-2 text-sm text-gray-300">
              Plot no. 2510, Road no. 25, Chemical Zone, Sarigam GIDC, Valsad -
              396155, Gujarat, India.
            </p>
            <p className="mt-2 text-sm">+91-9619228682</p>
            <p className="mt-1 text-sm">info@gourinex-industries.com</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold text-[#1381c4]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm mt-1 mr-2 ml-1 text-white">
              <li>
                <Link to="/" className="hover:text-white  text-center">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="hover:text-white text-center">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/industry" className="hover:text-white text-center">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/sustainability" className="hover:text-white">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link to="/news-events" className="hover:text-white">
                  News & Events
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal + Socials */}
          <div>
            <h4 className="text-xl font-semibold text-[#1381c4]">Legal</h4>
            <ul className="space-y-2 mt-1 text-sm ml-1 text-white">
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
            <div className="mt-6">
              <h4 className="font-semibold mb-2 text-[#1381c4]">Follow Us</h4>
              <div className="flex space-x-4 ml-1">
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
      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-white mt-10">
        ©2025 Gourinex. All Rights Reserved. Designed By Greens Media
      </div>
    </footer>
  );
};

export default Footer;
