import React, { useState, useEffect } from "react";

const ProductMultiSelect = ({
  selected,
  setSelected,
  industries,
  selectedIndustry,
}) => {
  const [products, setProducts] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (selectedIndustry) {
      const industry = industries.find(
        (ind) => ind.industry === selectedIndustry
      );
      if (industry) {
        setProducts(industry.cards);
      } else {
        setProducts([]);
      }
    } else {
      // If no industry selected, show all products
      const allProducts = industries.flatMap((ind) => ind.cards);
      setProducts(allProducts);
    }
  }, [selectedIndustry, industries]);

  const toggleSelection = (product) => {
    if (selected.some((p) => p.name === product.name)) {
      setSelected(selected.filter((p) => p.name !== product.name));
    } else {
      setSelected([...selected, product]);
    }
  };

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.formula.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative">
      <label className="block text-sm secondary-font font-medium text-gray-700 mb-1">
        Products of Interest
      </label>
      <div className="relative">
        <div
          className="w-full px-4 py-2 border text-black border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {selected.length === 0
            ? "Select products"
            : `${selected.length} product(s) selected`}
        </div>
        {isOpen && (
          <div className="absolute z-10 w-full mt-1 text-black bg-white border border-gray-300 rounded-md shadow-lg max-h-80 overflow-auto">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2 border-b text-black border-gray-200 focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {/* 4-column responsive grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 p-1">
              {filteredProducts.map((product, index) => {
                const isSelected = selected.some(
                  (p) => p.name === product.name
                );
                return (
                  <button
                    type="button"
                    key={index}
                    className={`text-left px-3 py-2 rounded-md border border-transparent hover:border-gray-200 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500 ${
                      isSelected ? "bg-green-50 border-green-200" : ""
                    }`}
                    onClick={() => toggleSelection(product)}
                  >
                    <div
                      className="font-medium text-black truncate"
                      title={product.name}
                    >
                      {product.name}
                    </div>
                    <div
                      className="text-xs text-gray-600 truncate"
                      title={product.formula}
                    >
                      {product.formula}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {selected.length > 0 && (
        <div className="mt-2">
          <div className="text-sm font-medium text-gray-700 mb-1">
            Selected Products:
          </div>
          <div className="flex flex-wrap gap-2">
            {selected.map((product, index) => (
              <div
                key={index}
                className="bg-green-100 text-green-800 text-sm px-2 py-1 rounded-full flex items-center"
              >
                {product.name}
                <button
                  type="button"
                  className="ml-1 text-green-600 hover:text-green-800"
                  onClick={() => toggleSelection(product)}
                  aria-label={`Remove ${product.name}`}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductMultiSelect;
