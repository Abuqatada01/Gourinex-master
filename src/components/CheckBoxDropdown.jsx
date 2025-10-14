import { useState } from "react";
import { ChevronDown } from "lucide-react";

const products = [
  "Chemical Product 1",
  "Chemical Product 2",
  "Chemical Product 3",
  "Chemical Product 4",
  "Chemical Product 5",
  "Chemical Product 6",
];

const CheckboxDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState([]);

  const toggleProduct = (product) => {
    setSelectedProducts((prev) =>
      prev.includes(product)
        ? prev.filter((p) => p !== product)
        : [...prev, product]
    );
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center px-4 py-2 border border-gray-300 rounded  text-black"
      >
        {selectedProducts.length > 0
          ? `${selectedProducts.length} selected`
          : "Select Products"}
        <ChevronDown className="ml-2" size={18} />
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-2 w-full bg-white border border-gray-300 rounded shadow max-h-48 overflow-auto">
          {products.map((product, index) => (
            <label
              key={index}
<<<<<<< HEAD
              className="flex items-center px-4 py-2 hover:bg-green-50 cursor-pointer text-sm secondary-font"
=======
              className="flex items-center px-4 py-2 hover:bg-green-50 cursor-pointer text-sm"
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
            >
              <input
                type="checkbox"
                className="mr-2 "
                checked={selectedProducts.includes(product)}
                onChange={() => toggleProduct(product)}
              />
              {product}
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default CheckboxDropdown;
