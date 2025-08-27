import { useEffect, useState } from "react";
import { Button } from "../../components/ui/button";

export default function FilterSidebar({
  selectedCategory,
  setSelectedCategory,
  selectedMaterials,
  setSelectedMaterials,
  setSelectedBrands,
}) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("http://localhost/fa_web/accessories.php");
        const data = await res.json();

        // Count products per category
        const categoryCounts = {};
        data.forEach((item) => {
          const cat = item.category?.trim(); // safety check
          if (cat) {
            if (categoryCounts[cat]) {
              categoryCounts[cat]++;
            } else {
              categoryCounts[cat] = 1;
            }
          }
        });

        // Convert to array for UI
        const categoryArray = [
          { id: "all", name: "All Accessories", count: data.length },
        ];

        Object.keys(categoryCounts).forEach((key) => {
          categoryArray.push({
            id: key, // ✅ keep original case
            name: key, // ✅ display as admin entered
            count: categoryCounts[key],
          });
        });

        setCategories(categoryArray);
      } catch (err) {
        console.error("Fetch categories error:", err);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="lg:w-80 flex-shrink-0">
      <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-8">
        <h3 className="text-lg font-medium text-black mb-6">Categories</h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors duration-300 ${
                selectedCategory.toLowerCase() === category.id.toLowerCase()
                  ? "bg-amber-50 text-amber-600 border border-amber-200"
                  : "hover:bg-gray-50 text-gray-700"
              }`}
            >
              <span className="font-medium">{category.name}</span>
              <span className="text-sm text-gray-500">({category.count})</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
