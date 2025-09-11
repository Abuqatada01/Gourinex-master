import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  ArrowUp,
  ChevronDown,
  Factory,
  Droplet,
  Leaf,
  Pill,import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  ArrowUp,
  ChevronDown,
  Factory,
  Droplet,
  Leaf,
  Pill,
  ShoppingCart,
  FlaskConical,
  GlassWater,
  Box,
  CarFront,
  PaintBucket,
  School2Icon,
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
      if (scrollY > 200) setShowScroll(true);
      else setShowScroll(false);

      if (scrollY > lastScrollY && scrollY > 80) {
        setScrollDir("down");
      } else {
        setScrollDir("up");
      }
      lastScrollY = scrollY > 0 ? scrollY : 0;
    };

    window.addEventListener("scroll", updateScrollDir);
    return () => window.removeEventListener("scroll", updateScrollDir);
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
      <motion.nav
        initial={{ y: 0 }}
        animate={{ y: scrollDir === "down" ? -100 : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="w-full fixed top-0 left-0 z-50 border-b-[0.5px] border-white bg-[#ffffffbe] backdrop-blur-lg "
      >
        <div className="max-w-[1450px] mx-auto px-4 py-2 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/logo-01.png" // <-- replace with your logo path
              alt="Gourinex Logo"
              className="w-30 h-auto object-contain"
            />
            {/* <h1 className="text-2xl secondary-font  pl-2 lg:text-3xl font-bold text-[#1381c4]">
              Gourinex
            </h1>{" "} */}
            <hr className="text-red text-xl secondary-fontbg-amber-600 rotate-90 " />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) =>
              link === "Industry" ? (
                <div key={link} className="relative industry-dropdown">
                  <button
                    onClick={() => setIsIndustryOpen(!isIndustryOpen)}
                    className="text-sm secondary-font lg:text-lg secondary-font font-semibold text-black flex items-center gap-1 hover:text-[#1381c4] cursor-pointer transition"
                  >
                    Industries{" "}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isIndustryOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isIndustryOpen && (
                    <div className="absolute top-full -left-[6rem] mt-2 w-[35rem] lg:w-[45rem] bg-white backdrop-blur-[2rem] border border-[#ffffff33] z-50 p-4 rounded-lg flex gap-6">
                      <ul className="space-y-2 text-sm secondary-font  lg:text-xl secondary-fontw-1/2">
                        {industryOptions
                          .slice(0, 5)
                          .map(({ title, icon: Icon }) => (
                            <li key={title} className="p-0 hover:text-white">
                              <Link
                                to={`/industry/${title
                                  .toLowerCase()
                                  .replace(/[^a-z0-9]+/g, "-")}`}
                                className="group flex items-center gap-2 border-[1.5px] text-black hover:bg-[#199b9d] rounded-lg text-md secondary-font lg:text-lg secondary-font p-2 hover:text-white transition"
                                onClick={() => setIsIndustryOpen(false)}
                              >
                                <Icon className="w-4 h-4 text-[#199b9d] group-hover:text-white group-hover:fill-white" />
                                {title}
                              </Link>
                            </li>
                          ))}
                      </ul>
                      <ul className="space-y-2 text-sm secondary-font lg:text-lg secondary-font w-1/2">
                        {industryOptions
                          .slice(5)
                          .map(({ title, icon: Icon }) => (
                            <li key={title} className="p-0">
                              <Link
                                to={`/industry/${title
                                  .toLowerCase()
                                  .replace(/[^a-z0-9]+/g, "-")}`}
                                className="group flex items-center gap-2 border-[1.5px] text-black hover:bg-[#199b9d] rounded-lg text-md secondary-font lg:text-lg secondary-font p-2 hover:text-white transition"
                                onClick={() => setIsIndustryOpen(false)}
                              >
                                <Icon className="w-4 h-4 text-[#199b9d] group-hover:text-white group-hover:fill-white" />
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
                  className="relative text-sm secondary-font lg:text-lg secondary-font font-semibold group"
                >
                  <span className="group-hover:text-[#1381c4] text-black transition">
                    {link}
                  </span>
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-900 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              )
            )}
            <Link
              to="/contact"
              className="ml-4 px-5 py-1.5 text-white bg-[#1381c4] hover:bg-[#199b9d]  rounded-full text-sm secondary-font lg:text-lg secondary-font font-bold  hover:text-white  transition"
            >
              Contact us
            </Link>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden text-[#EFF3DF]">
            <Menu
              onClick={() => setOpen(true)}
              size={28}
              className="cursor-pointer"
            />
          </div>
        </div>

        {/* Mobile Menu */}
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
                <h2 className="text-xl secondary-fontfont-semibold text-blue-900">
                  Gourinex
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
                        <span className="hover:text-blue-900 transition">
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
                            className="pl-4 mt-2 space-y-2 text-sm secondary-font"
                          >
                            {industryOptions.map((item) => (
                              <li key={item}>
                                <Link
                                  to={`/industry/${item
                                    .toLowerCase()
                                    .replace(/[^a-z0-9]+/g, "-")}`}
                                  className="block hover:text-blue-900"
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
                      className="hover:text-blue-900 transition"
                    >
                      {link}
                    </Link>
                  )
                )}
              </div>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-10 block w-full bg-[#1381c4] text-[#1381c4] rounded-full py-3 font-semibold hover:bg-blue-800 transition text-center"
              >
                Contact us
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Scroll to Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-blue-900 text-[#1381c4] shadow-lg hover:bg-blue-800 transition duration-300"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
};

export default Navbar;

  ShoppingCart,
  FlaskConical,
  GlassWater,
  Box,
  CarFront,
  PaintBucket,
  School2Icon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const industryOptions = [
  { title: "Textile, Pretreatment & Finishing", icon: Factory },
  { title: "Detergent & Cleaning Chemicals", icon: Droplet },
  { title: "Agrochemical Formulation Aids", icon: Leaf },
  { title: "Personal Care & Cosmetic Bases", icon: Pill },
  { title: "Industrial & Institutional Cleaning ", icon: School2Icon },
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
      if (scrollY > 200) setShowScroll(true);
      else setShowScroll(false);

      if (scrollY > lastScrollY && scrollY > 80) {
        setScrollDir("down");
      } else {
        setScrollDir("up");
      }
      lastScrollY = scrollY > 0 ? scrollY : 0;
    };

    window.addEventListener("scroll", updateScrollDir);
    return () => window.removeEventListener("scroll", updateScrollDir);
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
      <motion.nav
        initial={{ y: 0 }}
        animate={{ y: scrollDir === "down" ? -100 : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="w-full fixed top-0 left-0 z-50 border-b-[0.5px] border-white bg-[#ffffffbe] backdrop-blur-lg "
      >
        <div className="max-w-[1450px] mx-auto px-4 py-2 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/logo-01.png" // <-- replace with your logo path
              alt="Gourinex Logo"
              className="w-30 h-auto object-contain"
            />
            {/* <h1 className="text-2xl secondary-font  pl-2 lg:text-3xl font-bold text-[#1381c4]">
              Gourinex
            </h1>{" "} */}
            <hr className="text-red text-xl secondary-fontbg-amber-600 rotate-90 " />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) =>
              link === "Industry" ? (
                <div key={link} className="relative industry-dropdown">
                  <button
                    onClick={() => setIsIndustryOpen(!isIndustryOpen)}
                    className="text-sm secondary-font lg:text-lg secondary-font font-semibold text-black flex items-center gap-1 hover:text-[#1381c4] cursor-pointer transition"
                  >
                    Industries{" "}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isIndustryOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isIndustryOpen && (
                    <div className="absolute top-full -left-[6rem] mt-2 w-[35rem] lg:w-[45rem] bg-white backdrop-blur-[2rem] border border-[#ffffff33] z-50 p-4 rounded-lg flex gap-6">
                      <ul className="space-y-2 text-sm secondary-font  lg:text-xl secondary-fontw-1/2">
                        {industryOptions
                          .slice(0, 5)
                          .map(({ title, icon: Icon }) => (
                            <li key={title} className="p-0 hover:text-white">
                              <Link
                                to={`/industry/${title
                                  .toLowerCase()
                                  .replace(/[^a-z0-9]+/g, "-")}`}
                                className="group flex items-center gap-2 border-[1.5px] text-black hover:bg-[#199b9d] rounded-lg text-md secondary-font lg:text-lg secondary-font p-2 hover:text-white transition"
                                onClick={() => setIsIndustryOpen(false)}
                              >
                                <Icon className="w-4 h-4 text-[#199b9d] group-hover:text-white group-hover:fill-white" />
                                {title}
                              </Link>
                            </li>
                          ))}
                      </ul>
                      <ul className="space-y-2 text-sm secondary-font lg:text-lg secondary-font w-1/2">
                        {industryOptions
                          .slice(5)
                          .map(({ title, icon: Icon }) => (
                            <li key={title} className="p-0">
                              <Link
                                to={`/industry/${title
                                  .toLowerCase()
                                  .replace(/[^a-z0-9]+/g, "-")}`}
                                className="group flex items-center gap-2 border-[1.5px] text-black hover:bg-[#199b9d] rounded-lg text-md secondary-font lg:text-lg secondary-font p-2 hover:text-white transition"
                                onClick={() => setIsIndustryOpen(false)}
                              >
                                <Icon className="w-4 h-4 text-[#199b9d] group-hover:text-white group-hover:fill-white" />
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
                  className="relative text-sm secondary-font lg:text-lg secondary-font font-semibold group"
                >
                  <span className="group-hover:text-[#1381c4] text-black transition">
                    {link}
                  </span>
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-900 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              )
            )}
            <Link
              to="/contact"
              className="ml-4 px-5 py-1.5 text-white bg-[#1381c4] hover:bg-[#199b9d]  rounded-full text-sm secondary-font lg:text-lg secondary-font font-bold  hover:text-white  transition"
            >
              Contact us
            </Link>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden text-[#EFF3DF]">
            <Menu
              onClick={() => setOpen(true)}
              size={28}
              className="cursor-pointer"
            />
          </div>
        </div>

        {/* Mobile Menu */}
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
                <h2 className="text-xl secondary-fontfont-semibold text-blue-900">
                  Gourinex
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
                        <span className="hover:text-blue-900 transition">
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
                            className="pl-4 mt-2 space-y-2 text-sm secondary-font"
                          >
                            {industryOptions.map((item) => (
                              <li key={item}>
                                <Link
                                  to={`/industry/${item
                                    .toLowerCase()
                                    .replace(/[^a-z0-9]+/g, "-")}`}
                                  className="block hover:text-blue-900"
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
                      className="hover:text-blue-900 transition"
                    >
                      {link}
                    </Link>
                  )
                )}
              </div>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-10 block w-full bg-[#1381c4] text-[#1381c4] rounded-full py-3 font-semibold hover:bg-blue-800 transition text-center"
              >
                Contact us
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Scroll to Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-blue-900 text-[#1381c4] shadow-lg hover:bg-blue-800 transition duration-300"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
};

export default Navbar;
