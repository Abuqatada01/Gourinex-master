import React, { useState, useRef, useEffect } from "react";

const ProductMultiSelect = ({ selected, setSelected }) => {
  const options = ["Chemicals", "Additives", "Polymers", "Solvents"];
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef();

  const toggleOption = (option) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-sm secondary-font font-medium text-gray-700 mb-1">
        Product List
      </label>
      <div
        className="border text-black border-gray-300 rounded-md px-4 py-2 cursor-pointer flex justify-between items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>
          {selected.length > 0 ? selected.join(", ") : "Select products"}
        </span>
        <i
          className={`fas fa-chevron-down ml-2 text-black transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        ></i>
      </div>

      {isOpen && (
        <div className="absolute mt-1 w-full text-black bg-white border border-gray-300 rounded-md shadow-lg z-10 max-h-48 overflow-y-auto">
          {options.map((option, idx) => (
            <label
              key={idx}
              className="flex items-center text-black px-4 py-2 hover:bg-gray-100 cursor-pointer"
            >
              <input
                type="checkbox"
                className="h-4 w-4 text-green-600 border-gray-300 rounded"
                checked={selected.includes(option)}
                onChange={() => toggleOption(option)}
              />
              <span className="ml-2 text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductMultiSelect;
