import React from "react";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { Link, Links } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative lg:m-0  lg:mt-[10rem] bg-black text-white  mt-[7rem] ">
      {/* Get in Touch Section - overlapping on black footer */}
      <div className="absolute lg:py-[3.25rem] lg:px-[2rem] mt-4 -top-24 left-1/2 transform -translate-x-1/2 w-[90%] lg:h-[12rem] bg-[#1381c4] px-6 py-10 md:py-12  lg:my-0 rounded-sm shadow-md">
        <div className=" mx-auto flex  md:flex-row  lg:justify-around items-center text-center md:text-left">
          <div>
            <h2 className="text-3xl lg:text-5xl primary-font uppercase font-bold mb-2">
              GET IN TOUCH
            </h2>
            <p className="text-sm secondary-font lg:text-lg secondary-font text-gray-200 max-w-4xl">
              Do you want to know more about our innovative, proprietary
              technologies or how our services can help you?
            </p>
          </div>
          <Link
            to="/contact"
            className="mt-6 md:mt-0 bg-white hover:bg-[#199b9d] hover:text-white text-black font-semibold py-2 px-6 rounded transition"
          >
            CONTACT US
          </Link>
        </div>
      </div>

      {/* Spacer for overlap */}
      <div className="pt-32" />

      {/* Main Footer */}
      <div className="px-[7rem] mb-6 flex justify-between flex-wrap lg:flex-nowrap md:flex-nowrap  items-baseline  mx-auto gap-2">
        {/* Logo & Address */}
        <div className="md:col-span-2">
          <div className="w-[8rem] h-[6rem] p-[-4rem] flex justify-center items-center ">
            <img
              src="/gourinexlogo.png"
              alt="logo"
              className="h-[8rem] w-full object-fill "
            />
          </div>
          <h2 className="text-2xl secondary-font font-semibold text-[#1381c4] ">
            {" "}
            Our Office
          </h2>
          <p className="mt-2 text-sm secondary-font w-[18rem] ">
            4th Floor, Tower C, Embassy 247 Park, Gandhi Nagar, Vikhroli West,
            Mumbai 400083, Maharashtra, India
          </p>
          <p className="mt-2 text-sm secondary-font">+91-9876543210</p>
          <p className="mt-1 text-sm secondary-font">abc@gmail.com</p>
        </div>
        <div className="md:col-span-2 ml-[2rem] ">
          <h2 className="text-2xl secondary-font font-semibold text-[#1381c4] ">
            {" "}
            Factory
          </h2>
          <p className="mt-2 text-sm secondary-font w-[18rem] ">
            4th Floor, Tower C, Embassy 247 Park, Gandhi Nagar, Vikhroli West,
            Mumbai 400083, Maharashtra, India
          </p>
          <p className="mt-2 text-sm secondary-font">+91-9876543210</p>
          <p className="mt-1 text-sm secondary-font">abc@gmail.com</p>
        </div>

        {/* <div className="flex justify-evenly flex-wrap lg:flex-nowrap items-center w-full "> */}
        {/* Footer Columns */}
        <div>
          <h4 className="font-bold  mb-3">Quick Links</h4>
          <ul className="space-y-1 text-sm secondary-font text-gray-400">
            <li>
              <Link href="#" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white">
                About Us
              </Link>
            </li>

            <li>
              <Link href="#" className="hover:text-white">
                Industries
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
                Sustainability
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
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

        <div>
          <h4 className="font-bold mb-3">LEGAL</h4>
          <ul className="space-y-1 text-sm secondary-font text-gray-400">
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
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-500">
        ©2025. Gourinex. All Rights Reserved. Designed By Greens Media
      </div>
    </footer>
  );
};

export default Footer;
