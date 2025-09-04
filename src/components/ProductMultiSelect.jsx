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
          <div className="absolute z-10 w-full mt-1 text-black bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2 border-b text-black border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {filteredProducts.map((product, index) => (
              <div
                key={index}
                className={`px-4 py-2 cursor-pointer text-black hover:bg-gray-100 ${
                  selected.some((p) => p.name === product.name)
                    ? "bg-green-50"
                    : ""
                }`}
                onClick={() => toggleSelection(product)}
              >
                <div className="font-medium text-black ">{product.name}</div>
                <div className="text-sm text-gray-600">{product.formula}</div>
              </div>
            ))}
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
