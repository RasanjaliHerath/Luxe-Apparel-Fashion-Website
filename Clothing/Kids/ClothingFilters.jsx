import { brands, colors, genders, getColorStyle, sizes } from './ClothingData';

const ClothingFilters = ({
  searchQuery,
  setSearchQuery,
  showFilters,
  setShowFilters,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  selectedGender,
  setSelectedGender,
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
      className="glass-effect"
      style={{
        padding: '24px 0',
        borderBottom: '1px solid #334155',
        position: 'sticky',
        top: 0,
        zIndex: 40,
      }}
    >
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }

        /* Dark glass effect */
        .glass-effect {
          background: rgba(15, 23, 42, 0.9); /* slate-900 */
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .luxury-button {
          padding: 12px 24px;
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: #000;
          font-weight: 600;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .luxury-button:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(245, 158, 11, 0.3);
        }

        .luxury-input {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #334155;
          border-radius: 12px;
          font-size: 16px;
          transition: all 0.3s ease;
          outline: none;
          background: #0f172a;
          color: #f8fafc;
        }
        .luxury-input:focus {
          border-color: #f59e0b;
          box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.1);
        }

        .luxury-select {
          padding: 12px 16px;
          border: 2px solid #334155;
          border-radius: 12px;
          background: #0f172a;
          color: #f8fafc;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          outline: none;
        }
        .luxury-select:focus {
          border-color: #f59e0b;
          box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.1);
        }

        .filter-tag {
          padding: 8px 16px;
          background: #1e293b;
          color: #e2e8f0;
          border: 2px solid transparent;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 14px;
          font-weight: 500;
        }
        .filter-tag:hover {
          background: #f59e0b;
          color: #000;
          transform: scale(1.05);
        }
        .filter-tag.active {
          background: #f59e0b;
          color: #000;
          border-color: #d97706;
        }

        .view-toggle {
          padding: 12px;
          border: 2px solid #334155;
          background: #0f172a;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 18px;
          color: #f8fafc;
        }
        .view-toggle.active {
          background: #f59e0b;
          border-color: #d97706;
          color: #000;
        }
        .view-toggle:first-child {
          border-radius: 8px 0 0 8px;
          border-right: 1px solid #334155;
        }
        .view-toggle:last-child {
          border-radius: 0 8px 8px 0;
          border-left: 1px solid #334155;
        }
      `}</style>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            flexDirection: window.innerWidth < 1024 ? 'column' : 'row',
            alignItems: window.innerWidth < 1024 ? 'stretch' : 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          {/* Search + Filter Toggle */}
          <div
            style={{
              display: 'flex',
              flexDirection: window.innerWidth < 640 ? 'column' : 'row',
              gap: '16px',
              flex: 1,
            }}
          >
            <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
              <span
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '18px',
                  color: '#f8fafc',
                }}
              >
                🔍
              </span>
              <input
                type="text"
                placeholder="Search clothing..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="luxury-input"
                style={{ paddingLeft: '40px' }}
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="luxury-button"
              style={{
                background: showFilters ? '#f59e0b' : 'transparent',
                border: '2px solid #f59e0b',
                color: showFilters ? '#000' : '#facc15',
              }}
            >
              🎛️ Filters
              <span
                style={{
                  transform: showFilters ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s ease',
                }}
              >
                ⌄
              </span>
            </button>
          </div>

          {/* Sort + View Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="luxury-select"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="popular">Most Popular</option>
            </select>

            <div style={{ display: 'flex', overflow: 'hidden' }}>
              <button
                onClick={() => setViewMode('grid')}
                className={`view-toggle ${viewMode === 'grid' ? 'active' : ''}`}
              >
                ⊞
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`view-toggle ${viewMode === 'list' ? 'active' : ''}`}
              >
                ☰
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Filters */}
        {showFilters && (
          <div
            className="animate-fadeInUp"
            style={{
              marginTop: '24px',
              padding: '24px',
              background: '#1e293b',
              borderRadius: '16px',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns:
                  window.innerWidth < 768
                    ? '1fr'
                    : window.innerWidth < 1024
                    ? 'repeat(2, 1fr)'
                    : 'repeat(4, 1fr)',
                gap: '24px',
              }}
            >
              {/* Gender */}
              <div>
                <h3 style={{ fontWeight: '600', color: '#f8fafc', marginBottom: '12px' }}>Category</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {genders.map((gender) => (
                    <label
                      key={gender.value}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#e2e8f0' }}
                    >
                      <input
                        type="radio"
                        name="gender"
                        value={gender.value}
                        checked={selectedGender === gender.value}
                        onChange={(e) => setSelectedGender(e.target.value)}
                        style={{ accentColor: '#f59e0b' }}
                      />
                      <span>{gender.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand */}
              <div>
                <h3 style={{ fontWeight: '600', color: '#f8fafc', marginBottom: '12px' }}>Brand</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '180px', overflowY: 'auto' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#e2e8f0' }}>
                    <input
                      type="radio"
                      name="brand"
                      value="all"
                      checked={selectedBrand === 'all'}
                      onChange={(e) => setSelectedBrand(e.target.value)}
                      style={{ accentColor: '#f59e0b' }}
                    />
                    <span>All Brands</span>
                  </label>
                  {brands.map((brand) => (
                    <label key={brand} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#e2e8f0' }}>
                      <input
                        type="radio"
                        name="brand"
                        value={brand}
                        checked={selectedBrand === brand}
                        onChange={(e) => setSelectedBrand(e.target.value)}
                        style={{ accentColor: '#f59e0b' }}
                      />
                      <span>{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <h3 style={{ fontWeight: '600', color: '#f8fafc', marginBottom: '12px' }}>Size</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                  {sizes.slice(0, 12).map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(selectedSize === size ? 'all' : size)}
                      className={`filter-tag ${selectedSize === size ? 'active' : ''}`}
                      style={{ padding: '8px 12px', fontSize: '12px' }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div>
                <h3 style={{ fontWeight: '600', color: '#f8fafc', marginBottom: '12px' }}>Color</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                  {colors.slice(0, 9).map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(selectedColor === color ? 'all' : color)}
                      className={`filter-tag ${selectedColor === color ? 'active' : ''}`}
                      style={{
                        padding: '10px 14px',
                        fontSize: '13px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        minWidth: '80px',
                        justifyContent: 'flex-start',
                      }}
                    >
                      <div
                        style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          backgroundColor: getColorStyle(color),
                          border: '2px solid #475569',
                          marginRight: '6px',
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ whiteSpace: 'nowrap' }}>{color}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Price */}
            <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #334155' }}>
              <h3 style={{ fontWeight: '600', color: '#f8fafc', marginBottom: '12px' }}>Price Range</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <input
                  type="range"
                  min="0"
                  max="30000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  style={{
                    flex: 1,
                    height: '8px',
                    borderRadius: '4px',
                    background: '#334155',
                    outline: 'none',
                    cursor: 'pointer',
                    accentColor: '#f59e0b',
                  }}
                />
                <span style={{ color: '#e2e8f0', fontWeight: '500' }}>Rs.0 - Rs.{priceRange[1]}</span>
              </div>
            </div>

            {/* Clear Filters */}
            <div
              style={{
                marginTop: '24px',
                paddingTop: '24px',
                borderTop: '1px solid #334155',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ color: '#94a3b8' }}>{filteredProducts.length} products found</span>
              <button
                onClick={clearAllFilters}
                style={{
                  padding: '8px 16px',
                  color: '#94a3b8',
                  background: 'transparent',
                  border: 'none',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'color 0.3s ease',
                }}
                onMouseOver={(e) => (e.target.style.color = '#f8fafc')}
                onMouseOut={(e) => (e.target.style.color = '#94a3b8')}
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
