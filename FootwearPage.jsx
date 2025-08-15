
import { useEffect, useRef, useState } from "react";
import FilterSidebar from "../components/Footwear/FilterSidebar";
import HeroSection from "../components/Footwear/HeroSection";
import { products } from "../components/Footwear/ProductData";
import ProductsSection from "../components/Footwear/ProductsSection";

const categories = [
  { id: "all", name: "All Footwear", count: 84 },
  { id: "dress-shoes", name: "Dress Shoes", count: 12 },
  { id: "sneakers", name: "Luxury Sneakers", count: 18 },
  { id: "boots", name: "Boots", count: 18 },
  { id: "heels", name: "Heels", count: 18 },
  { id: "loafers", name: "Loafers", count: 18 },
];

export function FootwearPage() {
  const [viewMode, setViewMode] = useState("grid");
  const [likedProducts, setLikedProducts] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);



  const mainContentRef = useRef(null);
  const didMount = useRef(false);
  const prevFilters = useRef({
    selectedCategory: "all",
    selectedSizes: [],
    selectedBrands: [],
    sortBy: "featured"
  });

  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      prevFilters.current = {
        selectedCategory,
        selectedSizes,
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
      prev.selectedSizes.join(",") !== selectedSizes.join(",");
    prevFilters.current = {
      selectedCategory,
      selectedSizes,
      selectedBrands,
      sortBy
    };
    if (!changed) return;
    if (mainContentRef.current) {
      const topPosition = mainContentRef.current.offsetTop;
      window.scrollTo({
        top: topPosition,
        behavior: "smooth",
      });
    }
  }, [selectedCategory, selectedSizes, selectedBrands, sortBy]);

  // Always reset visibleCount to 6 when filters change
  useEffect(() => {
    setVisibleCount(6);
  }, [selectedCategory, selectedSizes, selectedBrands, sortBy]);

  // Filtering
  let filteredProducts = products;
  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === selectedCategory
    );
  }
  if (selectedSizes.length > 0) {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.sizes && product.sizes.some((size) => selectedSizes.includes(size))
    );
  }
  if (selectedBrands.length > 0) {
    filteredProducts = filteredProducts.filter((product) =>
      selectedBrands.includes(product.brand)
    );
  }

  // Sorting
  if (sortBy === "price-low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) =>
        parseInt(a.price.replace(/\D/g, "")) - parseInt(b.price.replace(/\D/g, ""))
    );
  } else if (sortBy === "price-high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) =>
        parseInt(b.price.replace(/\D/g, "")) - parseInt(a.price.replace(/\D/g, ""))
    );
  } else if (sortBy === "rating") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "newest") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
    );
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
      {/* Main Content */}
      <section className="py-12" ref={mainContentRef}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            <FilterSidebar
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedSizes={selectedSizes}
              setSelectedSizes={setSelectedSizes}
              selectedBrands={selectedBrands}
              setSelectedBrands={setSelectedBrands}
            />
            <ProductsSection
              filteredProducts={filteredProducts}
              viewMode={viewMode}
              setViewMode={setViewMode}
              sortBy={sortBy}
              setSortBy={setSortBy}
              likedProducts={likedProducts}
              toggleLike={toggleLike}
              visibleCount={visibleCount}
              setVisibleCount={setVisibleCount}
              selectedCategory={selectedCategory}
              categories={categories}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default FootwearPage;
