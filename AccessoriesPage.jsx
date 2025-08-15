import { useEffect, useRef, useState } from "react";
import FilterSidebar from "../components/Accessories/FilterSidebar";
import HeroSection from "../components/Accessories/HeroSection";
import ProductsSection from "../components/Accessories/ProductsSection";

import { products } from "../components/Accessories/AccoessoriesData";

const categories = [
  { id: "all", name: "All Accessories", count: 49 },
  { id: "handbags", name: "Handbags", count: 7 },
  { id: "watches", name: "Watches", count: 10 },
  { id: "jewelry", name: "Jewelry", count: 12 },
  { id: "sunglasses", name: "Sunglasses", count: 10 },
  { id: "belts", name: "Belts", count: 10 },
];

const AccessoriesPage = () => {

  const [viewMode, setViewMode] = useState("grid");
  const [likedProducts, setLikedProducts] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);

  const mainContentRef = useRef(null);
  const didMount = useRef(false);
  const prevFilters = useRef({
    selectedCategory: "all",
    selectedMaterials: [],
    selectedBrands: [],
    sortBy: "featured"
  });

  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      prevFilters.current = {
        selectedCategory,
        selectedMaterials,
        selectedBrands,
        sortBy
      };
      return;
    }
    // Only scroll if a filter value actually changed (not on first mount)
    const prev = prevFilters.current;
    const changed =
      prev.selectedCategory !== selectedCategory ||
      prev.sortBy !== sortBy ||
      prev.selectedBrands.join(",") !== selectedBrands.join(",") ||
      prev.selectedMaterials.join(",") !== selectedMaterials.join(",");
    prevFilters.current = {
      selectedCategory,
      selectedMaterials,
      selectedBrands,
      sortBy
    };
    if (!changed) return;
    if (mainContentRef.current) {
      const topPosition = mainContentRef.current.offsetTop;
      window.scrollTo({ top: topPosition, behavior: "smooth" });
    }
  }, [selectedCategory, selectedMaterials, selectedBrands, sortBy]);

  // Always reset visibleCount to 6 when filters change
  useEffect(() => {
    setVisibleCount(6);
  }, [selectedCategory, selectedMaterials, selectedBrands, sortBy]);

  // Filtering
  let filteredProducts = products;
  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === selectedCategory
    );
  }
  if (selectedMaterials.length > 0) {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.material &&
        product.material.some((mat) =>
          selectedMaterials.some(
            (selected) => mat.toLowerCase() === selected.toLowerCase()
          )
        )
    );
  }
  if (selectedBrands.length > 0) {
    filteredProducts = filteredProducts.filter((product) =>
      selectedBrands.includes(product.brand)
    );
  }

  // For Load More: only show up to visibleCount
  const visibleProducts = filteredProducts.slice(0, visibleCount);

  // Sorting
  switch (sortBy) {
    case "price-low":
      filteredProducts = filteredProducts
        .slice()
        .sort(
          (a, b) =>
            parseFloat(a.price.replace(/[^\d.]/g, "")) -
            parseFloat(b.price.replace(/[^\d.]/g, ""))
        );
      break;
    case "price-high":
      filteredProducts = filteredProducts
        .slice()
        .sort(
          (a, b) =>
            parseFloat(b.price.replace(/[^\d.]/g, "")) -
            parseFloat(a.price.replace(/[^\d.]/g, ""))
        );
      break;
    case "newest":
      filteredProducts = filteredProducts
        .slice()
        .sort(
          (a, b) => (b.isNew === true ? 1 : 0) - (a.isNew === true ? 1 : 0)
        );
      break;
    case "rating":
      filteredProducts = filteredProducts
        .slice()
        .sort((a, b) => b.rating - a.rating);
      break;
    default:
    // featured or default sorting - no action needed
  }

  const toggleLike = (productId) => {
    setLikedProducts((prev) => ({
      ...prev,
      [productId]: !prev[productId],
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection />
      <section className="py-12" ref={mainContentRef}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            <FilterSidebar
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedMaterials={selectedMaterials}
              setSelectedMaterials={setSelectedMaterials}
              selectedBrands={selectedBrands}
              setSelectedBrands={setSelectedBrands}
            />
            <ProductsSection
              filteredProducts={visibleProducts}
              viewMode={viewMode}
              setViewMode={setViewMode}
              sortBy={sortBy}
              setSortBy={setSortBy}
              likedProducts={likedProducts}
              toggleLike={toggleLike}
              selectedCategory={selectedCategory}
              categories={categories}
              visibleCount={visibleCount}
              setVisibleCount={setVisibleCount}
              totalFiltered={filteredProducts.length}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default AccessoriesPage;
