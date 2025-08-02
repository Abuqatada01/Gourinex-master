import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [showScroll, setShowScroll] = useState(false);
  const links = ["About Us", "Industry", "Sustainability", "News & Events"];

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

  return (
    <>
      <nav className="w-full fixed top-0 left-0 z-50 bg-white text-black shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link to="/">
            <h1 className="text-2xl font-bold text-black">Gourinex</h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link}
                to={`/${link.toLowerCase().replace(/ /g, "-")}`}
                className="relative text-sm font-semibold group"
              >
                <span className="text-black group-hover:text-blue-900 transition">
                  {link}
                </span>
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-900 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-4 px-5 py-1.5 bg-blue-900 text-white rounded-full text-sm font-semibold hover:bg-white hover:text-blue-900 border border-blue-900 transition"
            >
              Contact us
            </Link>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden text-blue-900">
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
                <h2 className="text-xl font-semibold text-blue-900">
                  Gourinex
                </h2>
                <X
                  onClick={() => setOpen(false)}
                  className="cursor-pointer"
                  size={26}
                />
              </div>

              <div className="flex flex-col gap-6 text-base font-medium">
                {links.map((link) => (
                  <Link
                    key={link}
                    to={`/${link.toLowerCase().replace(/ /g, "-")}`}
                    onClick={() => setOpen(false)}
                    className="hover:text-blue-900 transition"
                  >
                    {link}
                  </Link>
                ))}
              </div>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-10 block w-full bg-blue-900 text-white rounded-full py-3 font-semibold hover:bg-blue-800 transition text-center"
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
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-blue-900 text-white shadow-lg hover:bg-blue-800 transition duration-300"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
};

export default Navbar;
