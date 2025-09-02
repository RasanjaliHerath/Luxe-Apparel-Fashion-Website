import React from "react";

const ClothingFilters = ({
  searchQuery,
  setSearchQuery,
  showFilters,
  setShowFilters,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  priceRange,
  setPriceRange,
  totalProducts = 0, // parent passes final filtered count
  clearAllFilters,
}) => {
  return (
    <section
      className="glass-effect"
      style={{
        padding: "24px 0",
        borderBottom: "1px solid #e5e7eb",
        position: "sticky",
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
        .glass-effect {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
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
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          font-size: 16px;
          transition: all 0.3s ease;
          outline: none;
        }
        .luxury-input:focus {
          border-color: #f59e0b;
          box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.1);
        }
        .luxury-select {
          padding: 12px 16px;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          background: white;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          outline: none;
        }
        .luxury-select:focus {
          border-color: #f59e0b;
          box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.1);
        }
        .view-toggle {
          padding: 12px;
          border: 2px solid #e5e7eb;
          background: white;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 18px;
        }
        .view-toggle.active {
          background: #f59e0b;
          border-color: #d97706;
          color: #000;
        }
        .view-toggle:first-child {
          border-radius: 8px 0 0 8px;
          border-right: 1px solid #e5e7eb;
        }
        .view-toggle:last-child {
          border-radius: 0 8px 8px 0;
          border-left: 1px solid #e5e7eb;
        }
      `}</style>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
        <div
          style={{
            display: "flex",
            flexDirection: window.innerWidth < 1024 ? "column" : "row",
            alignItems: window.innerWidth < 1024 ? "stretch" : "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          {/* Search and Filter Toggle */}
          <div
            style={{
              display: "flex",
              flexDirection: window.innerWidth < 640 ? "column" : "row",
              gap: "16px",
              flex: 1,
            }}
          >
            {/* <div style={{ position: "relative", flex: 1, maxWidth: "400px" }}>
              <span
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: "18px",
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
                style={{ paddingLeft: "40px" }}
              />
            </div> */}

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="luxury-button"
              style={{
                background: showFilters ? "#f59e0b" : "transparent",
                border: "2px solid #f59e0b",
                color: showFilters ? "#000" : "#f59e0b",
              }}
            >
              🎛️ Filters
              <span
                style={{
                  transform: showFilters ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s ease",
                }}
              >
                ⌄
              </span>
            </button>
          </div>

          {/* Sort and View Options */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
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

            <div style={{ display: "flex", overflow: "hidden" }}>
              <button
                onClick={() => setViewMode("grid")}
                className={`view-toggle ${viewMode === "grid" ? "active" : ""}`}
              >
                ⊞
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`view-toggle ${viewMode === "list" ? "active" : ""}`}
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
              marginTop: "24px",
              padding: "24px",
              background: "#f9fafb",
              borderRadius: "16px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <h3
                style={{
                  fontWeight: "600",
                  color: "#1f2937",
                  marginBottom: "12px",
                  alignSelf: "flex-start",
                }}
              >
                Price Range
              </h3>

              <input
                type="range"
                min="0"
                max="30000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                style={{
                  width: "95%",
                  height: "8px",
                  borderRadius: "4px",
                  background: "#e5e7eb",
                  outline: "none",
                  cursor: "pointer",
                  accentColor: "#f59e0b",
                }}
              />
              <span
                style={{
                  color: "#374151",
                  fontWeight: "500",
                  marginTop: "6px",
                  alignSelf: "flex-start",
                }}
              >
                Rs.0 - Rs.{priceRange[1]}
              </span>

              {/* Products Found + Clear Filters */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "12px",
                  width: "95%",
                }}
              >
                <span style={{ color: "#6b7280", fontWeight: "500" }}>
                  {totalProducts} products found
                </span>
                <button
                  onClick={clearAllFilters}
                  style={{
                    padding: "6px 12px",
                    color: "#6b7280",
                    background: "transparent",
                    border: "none",
                    fontWeight: "500",
                    cursor: "pointer",
                    transition: "color 0.3s ease",
                  }}
                  onMouseOver={(e) => (e.target.style.color = "#1f2937")}
                  onMouseOut={(e) => (e.target.style.color = "#6b7280")}
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ClothingFilters;
