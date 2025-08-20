import { useState } from "react";
import { Button } from "../../components/ui/button";

const categories = [
  { id: "all", name: "All Footwear", count: 84 },
  { id: "dress-shoes", name: "Dress Shoes", count: 12 },
  { id: "sneakers", name: "Luxury Sneakers", count: 18 },
  { id: "boots", name: "Boots", count: 18 },
  { id: "heels", name: "Heels", count: 18 },
  { id: "loafers", name: "Loafers", count: 18 },
];

const brands = [
  "Ferragamo",
  "Louboutin",
  "Balenciaga",
  "Saint Laurent",
  "Gucci",
  "Jimmy Choo",
];

export default function FilterSidebar({
  selectedCategory,
  setSelectedCategory,
  selectedSizes,
  setSelectedSizes,
  selectedBrands,
  setSelectedBrands,
}) {
  return (
    <div className="lg:w-80 flex-shrink-0">
      <div className="bg-gray-900 rounded-2xl p-6 shadow-lg sticky top-8">
        <h3 className="text-lg font-medium text-white mb-6">Categories</h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors duration-300 ${
                selectedCategory === category.id
                  ? "bg-amber-700 text-amber-200 border border-amber-600"
                  : "hover:bg-gray-800 text-white"
              }`}
            >
              <span className="font-medium">{category.name}</span>
              <span className="text-sm text-gray-400">({category.count})</span>
            </button>
          ))}
        </div>

        {/* Size Filter */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <h4 className="font-medium text-white mb-4">Size (US)</h4>
          <div className="grid grid-cols-4 gap-2">
            {["6", "7", "8", "9", "10", "11", "12", "13"].map((size) => (
              <button
                key={size}
                className={`p-2 border rounded-lg text-sm font-medium transition-colors duration-300 ${
                  selectedSizes.includes(size)
                    ? "bg-amber-700 border-amber-500 text-amber-200"
                    : "border-gray-700 hover:bg-gray-800 hover:border-amber-500 text-white"
                }`}
                onClick={() => {
                  setSelectedSizes((prev) =>
                    prev.includes(size)
                      ? prev.filter((s) => s !== size)
                      : [...prev, size]
                  );
                }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Brand Filter */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <h4 className="font-medium text-white mb-4">Brands</h4>
          <div className="space-y-2">
            {brands.map((brand) => (
              <label
                key={brand}
                className="flex items-center gap-3 cursor-pointer hover:text-amber-400"
              >
                <input
                  type="checkbox"
                  className="rounded border-gray-600 bg-gray-800"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => {
                    setSelectedBrands((prev) =>
                      prev.includes(brand)
                        ? prev.filter((b) => b !== brand)
                        : [...prev, brand]
                    );
                  }}
                />
                <span className="text-sm text-white">{brand}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
