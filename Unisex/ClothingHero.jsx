import React, { useEffect, useState } from "react";
import bgImage from "../../../assets/unisex.webp";

const ClothingHero = ({ visibleSections }) => {
  const [stats, setStats] = useState({
    productCount: 0,
    brandCount: 0,
    categoryCount: 0,
  });

useEffect(() => {
  fetch("http://localhost/fa_web/unisex.php?mode=stats")
    .then((res) => res.json())
    .then((data) => {
      setStats({
        productCount: data.total_products || 0,
        brandCount: data.unique_brands || 0,
        categoryCount: data.unique_categories || 0,
      });
    })
    .catch((err) => console.error("Error fetching stats:", err));
}, []);


  return (
    <section
      style={{
        position: "relative",
        height: "80vh",
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #1f2937 0%, #000000 50%, #92400e 100%)",
      }}
    >
      {/* Background Image */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.4,
        }}
      />
      {/* Dark Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.3) 100%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 20,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 20px",
          height: "100%",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          className={visibleSections.has("hero") ? "animate-slideInLeft" : ""}
          id="hero"
          data-section
          style={{
            maxWidth: "600px",
            opacity: visibleSections.has("hero") ? 1 : 0,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "8px 20px",
              background: "#f59e0b",
              color: "#000",
              fontWeight: "600",
              borderRadius: "25px",
              marginBottom: "24px",
            }}
          >
            Premium Unisex Collection
          </div>
          <h1
            style={{
              fontSize: "4rem",
              fontWeight: "bold",
              color: "#ffffff",
              marginBottom: "24px",
              lineHeight: "1.1",
            }}
          >
            Unisex
            <span style={{ display: "block" }} className="gradient-text">
              Luxury Clothing
            </span>
          </h1>
          <p
            style={{
              fontSize: "1.25rem",
              color: "#d1d5db",
              marginBottom: "32px",
              maxWidth: "500px",
              lineHeight: "1.6",
            }}
          >
            Discover timeless, inclusive designs crafted for everyone.  
            From everyday essentials to standout statement pieces — fashion without boundaries.
          </p>

          {/* Dynamic Stats */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "32px",
              marginBottom: "32px",
            }}
          >
            <div style={{ color: "#f59e0b" }}>
              <span style={{ fontSize: "2rem", fontWeight: "bold" }}>
                {stats.productCount}
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "0.875rem",
                  color: "#d1d5db",
                }}
              >
                Premium Pieces
              </span>
            </div>
            <div style={{ color: "#f59e0b" }}>
              <span style={{ fontSize: "2rem", fontWeight: "bold" }}>
                {stats.brandCount}
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "0.875rem",
                  color: "#d1d5db",
                }}
              >
                Top Brands
              </span>
            </div>
            <div style={{ color: "#f59e0b" }}>
              <span style={{ fontSize: "2rem", fontWeight: "bold" }}>
                {stats.categoryCount}
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "0.875rem",
                  color: "#d1d5db",
                }}
              >
                Collections
              </span>
            </div>
          </div>

          <button
            className="luxury-button"
            onClick={() =>
              document.getElementById("products")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore Collection <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ClothingHero;
