import { Button } from "../../components/ui/button";

const categories = [
  { id: "all", name: "All Accessories", count: 49 },
  { id: "handbags", name: "Handbags", count: 7 },
  { id: "watches", name: "Watches", count: 10 },
  { id: "jewelry", name: "Jewelry", count: 12 },
  { id: "sunglasses", name: "Sunglasses", count: 10 },
  { id: "belts", name: "Belts", count: 10 },
];

const materials = [
  "Leather",
  "Gold",
  "Silver",
  "Platinum",
  "Diamond",
  "Pearl",
];

const brands = [
  "Hermès",
  "Rolex",
  "Tiffany & Co.",
  "Ray-Ban",
  "Gucci",
  "Mikimoto",
];

export default function FilterSidebar({
  selectedCategory,
  setSelectedCategory,
  selectedMaterials,
  setSelectedMaterials,
  selectedBrands,
  setSelectedBrands,
}) {
  return (
    <div className="lg:w-80 flex-shrink-0">
              <div className="bg-gray-800 rounded-2xl p-6 shadow-lg sticky top-8">
                  <h3 className="text-lg font-medium text-white mb-6">Categories</h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors duration-300 ${
                selectedCategory === category.id
                  ? "bg-amber-50 text-amber-600 border border-amber-200"
                  : "hover:bg-gray-50 text-gray-700"
              }`}
            >
              <span className="font-medium">{category.name}</span>
              <span className="text-sm text-gray-500">({category.count})</span>
            </button>
          ))}
        </div>

        {/* Material Filter */}
        <div className="mt-8 pt-8 border-t border-gray-200">
                      <h4 className="font-medium text-white mb-4">Material</h4>
          <div className="space-y-2">
            {materials.map((material) => (
              <label
                key={material}
                className="flex items-center gap-3 cursor-pointer hover:text-amber-600"
              >
                <input
                  type="checkbox"
                  className="rounded border-gray-300"
                  checked={selectedMaterials.includes(material)}
                  onChange={(e) => {
                    setSelectedMaterials((prev) =>
                      e.target.checked
                        ? [...prev, material]
                        : prev.filter((m) => m !== material)
                    );
                  }}
                />
                <span className="text-sm">{material}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Brand Filter */}
        <div className="mt-8 pt-8 border-t border-gray-200">
                      <h4 className="font-medium text-white mb-4">Brands</h4>
          <div className="space-y-2">
            {brands.map((brand) => (
              <label
                key={brand}
                className="flex items-center gap-3 cursor-pointer hover:text-amber-600"
              >
                <input
                  type="checkbox"
                  className="rounded border-gray-300"
                  checked={selectedBrands.includes(brand)}
                  onChange={(e) => {
                    setSelectedBrands((prev) =>
                      e.target.checked
                        ? [...prev, brand]
                        : prev.filter((b) => b !== brand)
                    );
                  }}
                />
                <span className="text-sm">{brand}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
