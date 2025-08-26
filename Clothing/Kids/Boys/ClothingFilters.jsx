import { brands, colors, getColorStyle, sizes } from './ClothingData';

const ClothingFilters = ({
  searchQuery,
  setSearchQuery,
  showFilters,
  setShowFilters,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  selectedBrand,
  setSelectedBrand,
  selectedSize,
  setSelectedSize,
  selectedColor,
  setSelectedColor,
  priceRange,
  setPriceRange,
  filteredProducts,
  clearAllFilters
}) => {
  return (
    <section
      className="sticky top-0 z-40 border-b glass-effect 
                 bg-white/95 dark:bg-gray-900/95
                 border-gray-200 dark:border-gray-700"
    >
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }
        .glass-effect {
          backdrop-filter: blur(20px);
        }
        .luxury-button {
          padding: 12px 24px;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .luxury-input, .luxury-select {
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          font-size: 16px;
          transition: all 0.3s ease;
          outline: none;
        }
      `}</style>

      <div className="max-w-[1200px] mx-auto px-5 py-6">
        {/* Search + Filter Toggle */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">🔍</span>
              <input
                type="text"
                placeholder="Search clothing..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="luxury-input w-full py-3 pl-10 pr-4 
                           bg-white dark:bg-gray-800 
                           text-gray-900 dark:text-gray-100 
                           border-gray-300 dark:border-gray-600 
                           focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`luxury-button border-2 
                          ${showFilters 
                            ? "bg-amber-500 border-amber-500 text-black" 
                            : "bg-transparent border-amber-500 text-amber-500"}`}
            >
              🎛️ Filters
              <span
                className={`transform transition-transform duration-300 
                            ${showFilters ? "rotate-180" : "rotate-0"}`}
              >
                ⌄
              </span>
            </button>
          </div>

          {/* Sort + View Mode */}
          <div className="flex items-center gap-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="luxury-select py-3 px-4 
                         bg-white dark:bg-gray-800 
                         text-gray-900 dark:text-gray-100 
                         border-gray-300 dark:border-gray-600"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="popular">Most Popular</option>
            </select>

            <div className="flex overflow-hidden border border-gray-300 dark:border-gray-600 rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 text-lg 
                            ${viewMode === 'grid' 
                              ? "bg-amber-500 text-black" 
                              : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300"}`}
              >
                ⊞
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 text-lg 
                            ${viewMode === 'list' 
                              ? "bg-amber-500 text-black" 
                              : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300"}`}
              >
                ☰
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Filters */}
        {showFilters && (
          <div className="animate-fadeInUp mt-6 p-6 rounded-2xl 
                          bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
              {/* Brand */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Brand</h3>
                <div className="flex flex-col gap-2 max-h-44 overflow-y-auto">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="brand"
                      value="all"
                      checked={selectedBrand === 'all'}
                      onChange={(e) => setSelectedBrand(e.target.value)}
                      className="accent-amber-500"
                    />
                    <span className="text-gray-700 dark:text-gray-300">All Brands</span>
                  </label>
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="brand"
                        value={brand}
                        checked={selectedBrand === brand}
                        onChange={(e) => setSelectedBrand(e.target.value)}
                        className="accent-amber-500"
                      />
                      <span className="text-gray-700 dark:text-gray-300">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Size</h3>
                <div className="grid grid-cols-3 gap-2">
                  {sizes.slice(0, 12).map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(selectedSize === size ? 'all' : size)}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition 
                                  ${selectedSize === size 
                                    ? "bg-amber-500 text-black" 
                                    : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Color</h3>
                <div className="grid grid-cols-3 gap-2">
                  {colors.slice(0, 9).map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(selectedColor === color ? 'all' : color)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition 
                                  ${selectedColor === color 
                                    ? "bg-amber-500 text-black" 
                                    : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"}`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-gray-400"
                        style={{ backgroundColor: getColorStyle(color) }}
                      />
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Price Range */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Price Range</h3>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="0"
                  max="30000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="flex-1 accent-amber-500"
                />
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                  Rs.0 – Rs.{priceRange[1]}
                </span>
              </div>
            </div>

            {/* Clear Filters */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <span className="text-gray-500 dark:text-gray-400">
                {filteredProducts.length} products found
              </span>
              <button
                onClick={clearAllFilters}
                className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 font-medium"
              >
                Clear All Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ClothingFilters;
