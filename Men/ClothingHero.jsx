import React, { useEffect, useState } from "react";
import bgImage from "../../../assets/mens.webp";

const ClothingHero = ({ visibleSections }) => {
  const [stats, setStats] = useState({
    productCount: 0,
    brandCount: 0,
    categoryCount: 0,
  });

  useEffect(() => {
    fetch("http://localhost/fa_web/menclothing.php?mode=stats")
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
          "linear-gradient(135deg, #0f172a 0%, #000000 50%, #78350f 100%)",
      }}
    >
      <style>{`
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-slideInLeft { animation: slideInLeft 0.8s ease-out forwards; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .gradient-text {
          background: linear-gradient(135deg, #fbbf24, #d97706);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .luxury-button {
          padding: 0.75rem 1.5rem;
          background: linear-gradient(135deg, #fbbf24, #d97706);
          color: #000;
          font-weight: 600;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: clamp(0.875rem, 2vw, 1rem);
        }
        .luxury-button:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(251, 191, 36, 0.3);
        }
        @media (max-width: 1024px) {
          section { height: auto !important; padding: 4rem 0; }
        }
        @media (max-width: 768px) {
          section { padding: 3rem 1rem; }
          .stats { flex-direction: column !important; gap: 1rem !important; }
          .animate-float { display: none; }
        }
      `}</style>

      {/* Background */}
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
          opacity: 0.35,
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
            "linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.65) 50%, rgba(0,0,0,0.3) 100%)",
        }}
      />

      {/* Floating accents */}
      <div
        className="animate-float"
        style={{
          position: "absolute",
          top: "80px",
          right: "80px",
          width: "20px",
          height: "20px",
          background: "#fbbf24",
          borderRadius: "50%",
          opacity: 0.5,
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
              background: "#fbbf24",
              color: "#000",
              fontWeight: "600",
              borderRadius: "25px",
              marginBottom: "24px",
              fontSize: "clamp(0.75rem, 2vw, 1rem)",
            }}
          >
            Premium Men’s Style
          </div>
          <h1
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              fontWeight: "bold",
              color: "#ffffff",
              marginBottom: "24px",
              lineHeight: "1.1",
            }}
          >
            Elevated
            <span style={{ display: "block" }} className="gradient-text">
              Men’s Clothing
            </span>
          </h1>
          <p
            style={{
              fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
              color: "#d1d5db",
              marginBottom: "32px",
              maxWidth: "500px",
              lineHeight: "1.6",
            }}
          >
            Explore expertly tailored pieces for the modern man. From casual
            essentials to statement suits — crafted for confidence and style.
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
            <div style={{ color: "#fbbf24" }}>
              <span
                style={{
                  fontSize: "clamp(1.5rem, 4vw, 2rem)",
                  fontWeight: "bold",
                }}
              >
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
            <div style={{ color: "#fbbf24" }}>
              <span
                style={{
                  fontSize: "clamp(1.5rem, 4vw, 2rem)",
                  fontWeight: "bold",
                }}
              >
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
            <div style={{ color: "#fbbf24" }}>
              <span
                style={{
                  fontSize: "clamp(1.5rem, 4vw, 2rem)",
                  fontWeight: "bold",
                }}
              >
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
            Shop Collection <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ClothingHero;
