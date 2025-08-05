import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUp, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const industryOptions = [
  "Textile, Pretreatment & Finishing",
  "Detergent & Cleaning Chemicals",
  "Agrochemical Formulation Aids",
  "Personal Care & Cosmetic Bases",
  "Industrial & Institutional Cleaning (I&I)",
  "Paints, Inks & Coatings",
  "Water Treatment",
  "Oilfield & Lubricant Additives",
  "Leather, Paper & Pulp",
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [showScroll, setShowScroll] = useState(false);
  const [mobileIndustryOpen, setMobileIndustryOpen] = useState(false);
  const [isIndustryOpen, setIsIndustryOpen] = useState(false);
  const links = ["About Us", "Industry", "Sustainability", "News & Events"];

  // Scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Close industry dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".industry-dropdown")) {
        setIsIndustryOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <>
      <nav className="w-full fixed top-0 left-0 z-50 bg-white text-black shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link to="/">
            <h1 className="text-2xl font-bold text-black">Sameer Agency</h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) =>
              link === "Industry" ? (
                <div key={link} className="relative industry-dropdown">
                  <button
                    onClick={() => setIsIndustryOpen(!isIndustryOpen)}
<<<<<<< HEAD
                    className="text-sm font-semibold flex items-center gap-1 text-black cursor-pointer hover:text-blue-900 transition"
=======
                    className="text-sm font-semibold flex items-center gap-1 text-black cursor-pointer hover:text-green-900 transition"
>>>>>>> 7f032407c13d22437db37939fba16a29ecadaff6
                  >
                    Industry{" "}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isIndustryOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isIndustryOpen && (
                    <div className="absolute top-full left-0 mt-2 w-72 bg-white border shadow-lg z-50">
                      <ul className="p-3 space-y-2 text-sm">
                        {industryOptions.map((item) => (
                          <li key={item}>
                            <Link
                              to={`/industry/${item
                                .toLowerCase()
                                .replace(/[^a-z0-9]+/g, "-")}`}
<<<<<<< HEAD
                              className="block hover:text-blue-900 transition px-3 py-1"
=======
                              className="block hover:text-green-900 transition px-3 py-1"
>>>>>>> 7f032407c13d22437db37939fba16a29ecadaff6
                              onClick={() => setIsIndustryOpen(false)}
                            >
                              {item}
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
                  className="relative text-sm font-semibold group"
                >
<<<<<<< HEAD
                  <span className="group-hover:text-blue-900 transition">
                    {link}
                  </span>
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-900 transition-all duration-300 group-hover:w-full"></span>
=======
                  <span className="group-hover:text-green-900 transition">
                    {link}
                  </span>
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-900 transition-all duration-300 group-hover:w-full"></span>
>>>>>>> 7f032407c13d22437db37939fba16a29ecadaff6
                </Link>
              )
            )}
            <Link
              to="/contact"
              className="ml-4 px-5 py-1.5 bg-green-900 text-white rounded-full text-sm font-semibold hover:bg-white hover:text-green-900 border border-green-900 transition"
            >
              Contact us
            </Link>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden text-green-900">
            <Menu
              onClick={() => setOpen(true)}
              size={28}
              className="cursor-pointer"
            />
          </div>
        </div>

        {/* Mobile Slide Down Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              className="fixed top-0 left-0 w-full bg-white text-black z-50 px-6 py-6"
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-semibold text-green-900">
                  Sameer Agency
                </h2>
                <X
                  onClick={() => setOpen(false)}
                  className="cursor-pointer"
                  size={26}
                />
              </div>

              <div className="flex flex-col gap-6 text-base font-medium">
                {links.map((link) =>
                  link === "Industry" ? (
                    <div key={link}>
                      <div
                        className="flex justify-between items-center cursor-pointer"
                        onClick={() =>
                          setMobileIndustryOpen(!mobileIndustryOpen)
                        }
                      >
<<<<<<< HEAD
                        <span className="hover:text-blue-900 transition">
=======
                        <span className="hover:text-green-900 transition">
>>>>>>> 7f032407c13d22437db37939fba16a29ecadaff6
                          Industry
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileIndustryOpen ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                      <AnimatePresence>
                        {mobileIndustryOpen && (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 mt-2 space-y-2 text-sm"
                          >
                            {industryOptions.map((item) => (
                              <li key={item}>
                                <Link
                                  to={`/industry/${item
                                    .toLowerCase()
                                    .replace(/[^a-z0-9]+/g, "-")}`}
<<<<<<< HEAD
                                  className="block hover:text-blue-900"
=======
                                  className="block hover:text-green-900"
>>>>>>> 7f032407c13d22437db37939fba16a29ecadaff6
                                  onClick={() => setOpen(false)}
                                >
                                  {item}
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
                      className="hover:text-blue-900 transition"
=======
                      className="hover:text-green-900 transition"
>>>>>>> 7f032407c13d22437db37939fba16a29ecadaff6
                    >
                      {link}
                    </Link>
                  )
                )}
              </div>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-10 block w-full bg-green-900 text-white rounded-full py-3 font-semibold hover:bg-green-800 transition text-center"
              >
                Contact us
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Scroll to Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-green-900 text-white shadow-lg hover:bg-green-800 transition duration-300"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
};

export default Navbar;
