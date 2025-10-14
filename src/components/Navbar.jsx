import React, { useState, useEffect } from "react";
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
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const industryOptions = [
  { title: "Textile, Pretreatment & Finishing", icon: Factory },
  { title: "Detergent & Cleaning Chemicals", icon: Droplet },
  { title: "Agrochemical Formulation Aids", icon: Leaf },
  { title: "Personal Care & Cosmetic Bases", icon: Pill },
  { title: "Industrial & Institutional Cleaning", icon: School2Icon },
  { title: "Paints, Inks & Coatings", icon: PaintBucket },
  { title: "Water Treatment", icon: GlassWater },
  { title: "Oilfield & Lubricant Additives", icon: CarFront },
  { title: "Leather, Paper & Pulp", icon: Box },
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
    const updateScrollDir = () => {
      const scrollY = window.scrollY;
      setShowScroll(scrollY > 200);
      setScrollDir(scrollY > lastScrollY && scrollY > 80 ? "down" : "up");
      lastScrollY = scrollY > 0 ? scrollY : 0;
    };
    window.addEventListener("scroll", updateScrollDir);
    return () => window.removeEventListener("scroll", updateScrollDir);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".industry-dropdown")) setIsIndustryOpen(false);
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
            {links.map((link) =>
              link === "Industry" ? (
                <div key={link} className="relative industry-dropdown">
                  <button
                    onClick={() => setIsIndustryOpen(!isIndustryOpen)}
                    className="flex items-center gap-1 font-semibold text-black hover:text-gray-700 transition text-sm md:text-base lg:text-lg"
                  >
                    Industries
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isIndustryOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isIndustryOpen && (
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
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link}
                  to={`/${link.toLowerCase().replace(/ /g, "-")}`}
                  className="relative font-semibold text-black hover:text-gray-700 text-sm md:text-base lg:text-lg group"
                >
                  {link}
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all duration-300 group-hover:w-full"></span>
                </Link>
              )
            )}
            <Link
              to="/contact"
              className="px-5 py-2 bg-[#1381c4] text-white rounded-full font-bold hover:bg-gray-800 transition text-sm md:text-base lg:text-lg"
            >
              Contact us
            </Link>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden text-black">
            <Menu
              onClick={() => setOpen(true)}
              size={28}
              className="cursor-pointer"
              aria-label="Open menu"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              className="fixed inset-0 bg-white z-50 px-6 py-6 overflow-y-auto"
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <div className="flex justify-between items-center mb-8">
                <img src="/logo-01.png" alt="Logo" className="h-10" />
                <X
                  onClick={() => setOpen(false)}
                  className="cursor-pointer"
                  size={26}
                  aria-label="Close menu"
                />
              </div>

              <div className="flex flex-col gap-6 text-base font-medium text-black">
                {links.map((link) =>
                  link === "Industry" ? (
                    <div key={link}>
                      <button
                        className="flex justify-between items-center w-full"
                        onClick={() =>
                          setMobileIndustryOpen(!mobileIndustryOpen)
                        }
                      >
                        <span>Industry</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileIndustryOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileIndustryOpen && (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 mt-2 space-y-2 text-sm"
                          >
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
                      className="hover:text-gray-700"
                    >
                      {link}
                    </Link>
                  )
                )}
              </div>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-10 block w-full bg-[#1381c4] text-white rounded-full py-3 font-semibold hover:bg-gray-800 transition text-center"
              >
                Contact us
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Scroll to Top */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#1381c4] text-white shadow-lg hover:bg-gray-800 transition"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
};

export default Navbar;
