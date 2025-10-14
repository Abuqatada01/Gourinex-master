import React, { useState, useEffect } from "react";
<<<<<<< HEAD
import {
  Menu,
  X,
  ArrowUp,
  ChevronDown,
  Factory,
  Droplet,
  Leaf,
  Pill,
  School2Icon,
  PaintBucket,
  GlassWater,
  CarFront,
  Box,
} from "lucide-react";
=======
import { Menu, X, ArrowUp, ChevronDown } from "lucide-react";
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const industryOptions = [
<<<<<<< HEAD
  { title: "Textile, Pretreatment & Finishing", icon: Factory },
  { title: "Detergent & Cleaning Chemicals", icon: Droplet },
  { title: "Agrochemical Formulation Aids", icon: Leaf },
  { title: "Personal Care & Cosmetic Bases", icon: Pill },
  { title: "Industrial & Institutional Cleaning", icon: School2Icon },
  { title: "Paints, Inks & Coatings", icon: PaintBucket },
  { title: "Water Treatment", icon: GlassWater },
  { title: "Oilfield & Lubricant Additives", icon: CarFront },
  { title: "Leather, Paper & Pulp", icon: Box },
=======
  "Textile, Pretreatment & Finishing",
  "Detergent & Cleaning Chemicals",
  "Agrochemical Formulation Aids",
  "Personal Care & Cosmetic Bases",
  "Industrial & Institutional Cleaning (I&I)",
  "Paints, Inks & Coatings",
  "Water Treatment",
  "Oilfield & Lubricant Additives",
  "Leather, Paper & Pulp",
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [showScroll, setShowScroll] = useState(false);
  const [mobileIndustryOpen, setMobileIndustryOpen] = useState(false);
  const [isIndustryOpen, setIsIndustryOpen] = useState(false);
  const [scrollDir, setScrollDir] = useState("up");

  const links = ["About Us", "Industry", "Sustainability", "News & Events"];

  // Scroll tracking
  useEffect(() => {
    let lastScrollY = window.scrollY;
<<<<<<< HEAD
    const updateScrollDir = () => {
      const scrollY = window.scrollY;
      setShowScroll(scrollY > 200);
      setScrollDir(scrollY > lastScrollY && scrollY > 80 ? "down" : "up");
      lastScrollY = scrollY > 0 ? scrollY : 0;
    };
=======

    const updateScrollDir = () => {
      const scrollY = window.scrollY;
      if (scrollY > 200) setShowScroll(true);
      else setShowScroll(false);

      if (scrollY > lastScrollY && scrollY > 80) {
        setScrollDir("down");
      } else {
        setScrollDir("up");
      }
      lastScrollY = scrollY > 0 ? scrollY : 0;
    };

>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
    window.addEventListener("scroll", updateScrollDir);
    return () => window.removeEventListener("scroll", updateScrollDir);
  }, []);

<<<<<<< HEAD
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".industry-dropdown")) setIsIndustryOpen(false);
=======
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Close industry dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".industry-dropdown")) {
        setIsIndustryOpen(false);
      }
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: 0 }}
        animate={{ y: scrollDir === "down" ? -100 : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
<<<<<<< HEAD
        className="w-full fixed top-0 left-0 z-50 border-b border-gray-200 text-black bg-white"
      >
        <div className="max-w-screen-2xl mx-auto 2xl:px px-2 lg:px-0 md:px-8 py-2 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-start 2xl:-ml-8 gap-2">
            <img
              src="/logo-01.png"
              alt="Gourinex Logo"
              className="h-10 md:h-12 max-h-[50px] object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-10">
=======
        className="w-full fixed top-0 left-0 z-50 backdrop-blur-md tertiary-bg shadow-md"
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link to="/">
            <h1 className="text-2xl lg:text-3xl font-bold text-[#EFF3DF]">
              Gourinex
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
            {links.map((link) =>
              link === "Industry" ? (
                <div key={link} className="relative industry-dropdown">
                  <button
                    onClick={() => setIsIndustryOpen(!isIndustryOpen)}
<<<<<<< HEAD
                    className="flex items-center gap-1 font-semibold text-black hover:text-gray-700 transition text-sm md:text-base lg:text-lg"
                  >
                    Industries
=======
                    className="text-sm lg:text-lg font-semibold flex items-center gap-1 text-white cursor-pointer hover:text-green-900 transition"
                  >
                    Industry{" "}
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isIndustryOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isIndustryOpen && (
<<<<<<< HEAD
                    <div
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 
                       w-[90vw] md:w-[35rem] lg:w-[45rem] 
                     bg-white border rounded-lg shadow-lg 
                        p-4 flex flex-col md:flex-row gap-6 z-50"
                    >
                      <ul className="space-y-2 flex-1 text-sm md:text-base lg:text-lg">
                        {industryOptions
                          .slice(0, 5)
                          .map(({ title, icon: Icon }) => (
                            <li key={title}>
                              <Link
                                to={`/industry/${title
                                  .toLowerCase()
                                  .replace(/[^a-z0-9]+/g, "-")}`}
                                className="flex items-center gap-2 border p-2 rounded-lg hover:bg-[#199b9d] hover:text-white transition group"
                                onClick={() => setIsIndustryOpen(false)}
                              >
                                <Icon className="w-4 h-4 text-black group-hover:text-white transition-colors" />
                                {title}
                              </Link>
                            </li>
                          ))}
                      </ul>
                      <ul className="space-y-2 flex-1 text-sm md:text-base lg:text-lg">
                        {industryOptions
                          .slice(5)
                          .map(({ title, icon: Icon }) => (
                            <li key={title}>
                              <Link
                                to={`/industry/${title
                                  .toLowerCase()
                                  .replace(/[^a-z0-9]+/g, "-")}`}
                                className="flex items-center gap-2 border p-2 rounded-lg hover:bg-[#199b9d] hover:text-white transition group"
                                onClick={() => setIsIndustryOpen(false)}
                              >
                                <Icon className="w-4 h-4 text-black group-hover:text-white transition-colors" />
                                {title}
                              </Link>
                            </li>
                          ))}
=======
                    <div className="absolute top-full left-0 mt-2 w-[28rem] bg-[#35503a]/90 backdrop-blur-lg border border-[#ffffff33] shadow-lg z-50 p-4 rounded flex gap-6">
                      <ul className="space-y-2 text-sm lg:text-lg w-1/2">
                        {industryOptions.slice(0, 5).map((item) => (
                          <li key={item}>
                            <Link
                              to={`/industry/${item
                                .toLowerCase()
                                .replace(/[^a-z0-9]+/g, "-")}`}
                              className="block hover:text-green-900 transition px-2 py-1"
                              onClick={() => setIsIndustryOpen(false)}
                            >
                              {item}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <ul className="space-y-2 text-sm lg:text-lg w-1/2">
                        {industryOptions.slice(5).map((item) => (
                          <li key={item}>
                            <Link
                              to={`/industry/${item
                                .toLowerCase()
                                .replace(/[^a-z0-9]+/g, "-")}`}
                              className="block hover:text-green-900 transition px-2 py-1"
                              onClick={() => setIsIndustryOpen(false)}
                            >
                              {item}
                            </Link>
                          </li>
                        ))}
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link}
                  to={`/${link.toLowerCase().replace(/ /g, "-")}`}
<<<<<<< HEAD
                  className="relative font-semibold text-black hover:text-gray-700 text-sm md:text-base lg:text-lg group"
                >
                  {link}
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all duration-300 group-hover:w-full"></span>
=======
                  className="relative text-sm lg:text-lg font-semibold group"
                >
                  <span className="group-hover:text-green-900 transition">
                    {link}
                  </span>
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-900 transition-all duration-300 group-hover:w-full"></span>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
                </Link>
              )
            )}
            <Link
              to="/contact"
<<<<<<< HEAD
              className="px-5 py-2 bg-[#1381c4] text-white rounded-full font-bold hover:bg-gray-800 transition text-sm md:text-base lg:text-lg"
=======
              className="ml-4 px-5 py-1.5 bg-white text-black rounded-full text-sm lg:text-lg font-bold hover:bg-white hover:text-green-900  transition"
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
            >
              Contact us
            </Link>
          </div>

          {/* Mobile Menu Icon */}
<<<<<<< HEAD
          <div className="md:hidden text-black">
=======
          <div className="md:hidden text-[#EFF3DF]">
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
            <Menu
              onClick={() => setOpen(true)}
              size={28}
              className="cursor-pointer"
<<<<<<< HEAD
              aria-label="Open menu"
=======
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
            />
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
<<<<<<< HEAD
              className="fixed inset-0 bg-white z-50 px-6 py-6 overflow-y-auto"
=======
              className="fixed top-0 left-0 w-full bg-white text-black z-50 px-6 py-6"
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <div className="flex justify-between items-center mb-8">
<<<<<<< HEAD
                <img src="/logo-01.png" alt="Logo" className="h-10" />
=======
                <h2 className="text-xl font-semibold text-green-900">
                  Gourinex
                </h2>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
                <X
                  onClick={() => setOpen(false)}
                  className="cursor-pointer"
                  size={26}
<<<<<<< HEAD
                  aria-label="Close menu"
                />
              </div>

              <div className="flex flex-col gap-6 text-base font-medium text-black">
                {links.map((link) =>
                  link === "Industry" ? (
                    <div key={link}>
                      <button
                        className="flex justify-between items-center w-full"
=======
                />
              </div>

              <div className="flex flex-col gap-6 text-base font-medium">
                {links.map((link) =>
                  link === "Industry" ? (
                    <div key={link}>
                      <div
                        className="flex justify-between items-center cursor-pointer"
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
                        onClick={() =>
                          setMobileIndustryOpen(!mobileIndustryOpen)
                        }
                      >
<<<<<<< HEAD
                        <span>Industry</span>
=======
                        <span className="hover:text-green-900 transition">
                          Industry
                        </span>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileIndustryOpen ? "rotate-180" : ""
                          }`}
                        />
<<<<<<< HEAD
                      </button>
=======
                      </div>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
                      <AnimatePresence>
                        {mobileIndustryOpen && (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 mt-2 space-y-2 text-sm"
                          >
<<<<<<< HEAD
                            {industryOptions.map(({ title }) => (
                              <li key={title}>
                                <Link
                                  to={`/industry/${title
                                    .toLowerCase()
                                    .replace(/[^a-z0-9]+/g, "-")}`}
                                  className="block hover:text-gray-700"
                                  onClick={() => setOpen(false)}
                                >
                                  {title}
=======
                            {industryOptions.map((item) => (
                              <li key={item}>
                                <Link
                                  to={`/industry/${item
                                    .toLowerCase()
                                    .replace(/[^a-z0-9]+/g, "-")}`}
                                  className="block hover:text-green-900"
                                  onClick={() => setOpen(false)}
                                >
                                  {item}
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={link}
                      to={`/${link.toLowerCase().replace(/ /g, "-")}`}
                      onClick={() => setOpen(false)}
<<<<<<< HEAD
                      className="hover:text-gray-700"
=======
                      className="hover:text-green-900 transition"
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
                    >
                      {link}
                    </Link>
                  )
                )}
              </div>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
<<<<<<< HEAD
                className="mt-10 block w-full bg-[#1381c4] text-white rounded-full py-3 font-semibold hover:bg-gray-800 transition text-center"
=======
                className="mt-10 block w-full bg-[#1381c4] text-white rounded-full py-3 font-semibold hover:bg-green-800 transition text-center"
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
              >
                Contact us
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

<<<<<<< HEAD
      {/* Scroll to Top */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#1381c4] text-white shadow-lg hover:bg-gray-800 transition"
=======
      {/* Scroll to Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-green-900 text-white shadow-lg hover:bg-green-800 transition duration-300"
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
};

export default Navbar;
