import React, { useEffect, useState } from "react";
import bgImage from "../../../assets/kids.webp";

const ClothingHero = ({ visibleSections }) => {
  const [stats, setStats] = useState({
    productCount: 0,
    brandCount: 0,
    categoryCount: 0,
  });

  useEffect(() => {
    // Fetch stats from backend
    fetch("http://localhost/fa_web/get_kids_stats.php")
      .then((res) => res.json())
      .then((data) => {
        setStats({
          productCount: data.total_products,
          brandCount: data.unique_brands,
          categoryCount: data.unique_categories,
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
      {/* Background Overlay */}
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
            Kids Clothing Collection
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
            Stylish
            <span style={{ display: "block" }} className="gradient-text">
              Kidswear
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
            Fun, comfy, and full of charm — explore adorable outfits for every
            occasion, season, and little personality.
          </p>

          {/* Dynamic Stats */}
          <div
            className="stats"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "32px",
              marginBottom: "32px",
              flexWrap: "wrap",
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
                Cute Pieces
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
                Popular Brands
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
                Categories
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
            Shop Now <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ClothingHero;
