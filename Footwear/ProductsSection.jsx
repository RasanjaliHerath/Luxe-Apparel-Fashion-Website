import { useRef } from "react";
import { Grid3X3, List, Star } from "lucide-react";
import { Button } from "../../components/ui/button";
import SelectComponents from "../../components/ui/select";
import ProductCard from "./ProductCard";

const { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } = SelectComponents;

export default function ProductsSection({
  filteredProducts,
  viewMode,
  setViewMode,
  sortBy,
  setSortBy,
  likedProducts,
  toggleLike,
  visibleCount,
  setVisibleCount,
  selectedCategory,
  categories,
}) {
  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="flex-1">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-medium text-black">
            {selectedCategory === "all"
              ? "All Footwear"
              : categories.find((c) => c.id === selectedCategory)?.name}{" "}
            <span className="text-gray-500 ml-2">({filteredProducts.length} items)</span>
          </h2>
        </div>

        <div className="flex items-center gap-4 ">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48  text-black border-amber-500">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="bg-amber-500">
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center gap-2 border border-amber-400 rounded-lg p-1">
            <Button
              size="sm"
              variant={viewMode === "grid" ? "default" : "ghost"}
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded ${
                viewMode === "grid" ? "bg-amber-400 text-black" : "bg-transparent text-gray-700"
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant={viewMode === "list" ? "default" : "ghost"}
              onClick={() => setViewMode("list")}
              className={`p-2 rounded ${
                viewMode === "list" ? "bg-amber-400 text-black" : "bg-transparent text-gray-700"
              }`}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Products Grid/List */}
      <div
        className={`grid gap-8 ${
          viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
        }`}
      >
        {visibleProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            liked={likedProducts[product.id]}
            onToggleLike={toggleLike}
          />
        ))}
      </div>

      {/* Load More */}
      {visibleCount < filteredProducts.length && (
        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-amber-400 hover:bg-amber-500 text-black font-medium px-12 py-4 text-base rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl"
            onClick={() => setVisibleCount((c) => c + 6)}
          >
            Load More Products
          </Button>
        </div>
      )}
    </div>
  );
}
