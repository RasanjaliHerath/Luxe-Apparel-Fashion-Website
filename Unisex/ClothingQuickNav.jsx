import React, { useEffect, useState } from "react";

const ClothingQuickNav = ({ visibleSections, selectedCategory, setSelectedCategory }) => {
  const [subcategories, setSubcategories] = useState([]);

  // ✅ Fetch unisex categories dynamically
  useEffect(() => {
    fetch("http://localhost/fa_web/unisex.php?mode=categories")
      .then((res) => res.json())
      .then((data) => setSubcategories(data))
      .catch((err) => console.error("Error fetching unisex categories:", err));
  }, []);

  return (
    <section
      style={{
        padding: "48px 0",
        background: "linear-gradient(90deg, #f9fafb 0%, #fefce8 100%)",
      }}
    >
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }

        .filter-tag {
          flex: 0 0 auto;
          width: 120px;
          padding: 16px;
          background: #f3f4f6;
          color: #374151;
          border: 2px solid transparent;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 14px;
          font-weight: 500;
          text-align: center;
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

        /* Desktop: 8 items per row */
        @media (min-width: 1024px) {
          .filter-tag {
            width: calc(100% / 8 - 12px);
          }
        }

        /* Mobile: 2 items per row */
        @media (max-width: 640px) {
          .filter-tag {
            width: calc(100% / 2 - 12px);
          }
        }
      `}</style>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
        <div
          className={visibleSections.has("quick-nav") ? "animate-fadeInUp" : ""}
          id="quick-nav"
          data-section
          style={{ opacity: visibleSections.has("quick-nav") ? 1 : 0 }}
        >
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              textAlign: "center",
              color: "#1f2937",
              marginBottom: "32px",
            }}
          >
            Shop by Category
          </h2>

          {/* Dynamic Quick Nav */}
          <div
            style={{
              display: "flex",
              gap: "16px",
              overflowX: "auto",
              scrollBehavior: "smooth",
              WebkitOverflowScrolling: "touch",
              paddingBottom: "8px",
            }}
          >
            {subcategories.map((sub, index) => (
              <button
                key={sub.value}
                className={`filter-tag ${
                  selectedCategory === sub.value ? "active" : ""
                }`}
                onClick={() => {
                  setSelectedCategory(sub.value);
                  document
                    .getElementById("products")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                    marginBottom: "4px",
                  }}
                >
                  {sub.count}
                </div>
                <div style={{ fontSize: "0.75rem", fontWeight: "600" }}>
                  {sub.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClothingQuickNav;
