import React, { useState, useEffect } from "react";

const TrendingNow = () => {
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const API_URL = "http://localhost/fa_web/trending.php";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setTrendingProducts(data);
      } catch (error) {
        console.error("Error fetching trending products:", error);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(
        (prev) => (prev + 1) % Math.ceil(trendingProducts.length / 3)
      );
    }, 4000);
    return () => clearInterval(timer);
  }, [trendingProducts.length]);

  const ProductCard = ({ product }) => {
    let stockColor = "#52c41a"; // default green
    if (product.stock === "Out of Stock") stockColor = "#ff4d4f";
    else if (product.stock === "Low Stock") stockColor = "#faad14";

    return (
      <div
        style={{
          cursor: "pointer",
          transition: "all 0.5s ease",
          transform: hoveredProduct === product.id ? "scale(1.05)" : "scale(1)",
        }}
        onMouseEnter={() => setHoveredProduct(product.id)}
        onMouseLeave={() => setHoveredProduct(null)}
      >
        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow:
              hoveredProduct === product.id
                ? "0 25px 50px rgba(212, 175, 55, 0.3)"
                : "0 10px 30px rgba(0,0,0,0.1)",
            transition: "all 0.5s ease",
            border: "1px solid #f0f0f0",
          }}
        >
          {/* Image */}
          <div style={{ position: "relative", overflow: "hidden" }}>
            <div
              style={{
                aspectRatio: "4/5",
                backgroundImage: `url('${product.image}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                transition: "transform 0.7s ease",
                transform:
                  hoveredProduct === product.id ? "scale(1.1)" : "scale(1)",
              }}
            />

            {/* Badges */}
            {product.is_trending === "Trending" && (
              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  backgroundColor: "#fa8c16",
                  color: "#fff",
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: 600,
                }}
              >
                🔥 Trending
              </div>
            )}
            {product.label?.includes("New") && (
              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  backgroundColor: "#52c41a",
                  color: "#fff",
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: 600,
                }}
              >
                ✨ New
              </div>
            )}
            {product.label?.includes("Sale") && (
              <div
                style={{
                  position: "absolute",
                  top: product.label.includes("New") ? "48px" : "16px",
                  left: "16px",
                  backgroundColor: "#ff4d4f",
                  color: "#fff",
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: 600,
                }}
              >
                💸 Sale
              </div>
            )}
          </div>

          {/* Info */}
          <div style={{ padding: "24px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "16px",
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(212, 175, 55, 0.1)",
                  color: "#eebb15ff",
                  padding: "4px 8px",
                  borderRadius: "12px",
                  fontSize: "12px",
                  fontWeight: 600,
                  border: "1px solid rgba(212, 175, 55, 0.3)",
                }}
              >
                {product.brand}
              </div>
              <div
                style={{
                  backgroundColor: stockColor,
                  color: "#fff",
                  padding: "4px 8px",
                  borderRadius: "12px",
                  fontSize: "12px",
                  fontWeight: 600,
                }}
              >
                {product.stock}
              </div>
            </div>

            <h3
              style={{
                fontSize: "18px",
                fontWeight: 600,
                color: hoveredProduct === product.id ? "#f1bd0fff" : "#000",
                marginBottom: "16px",
                transition: "color 0.3s ease",
              }}
            >
              {product.name}
            </h3>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <span style={{ fontSize: "20px", fontWeight: 700 }}>
                  Rs. {Number(product.price).toLocaleString()}
                </span>
                {product.originalprice && (
                  <span
                    style={{
                      fontSize: "14px",
                      textDecoration: "line-through",
                      color: "rgba(0,0,0,0.5)",
                    }}
                  >
                    Rs. {Number(product.originalprice).toLocaleString()}
                  </span>
                )}
              </div>

              {/* Always show Buy Now button */}
              <button
                style={{
                  padding: "6px 12px",
                  backgroundColor: "#25d366",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
                onClick={() => {
                  const phoneNumber = "YOUR_PHONE_NUMBER";
                  const message = encodeURIComponent(
                    `Hello, I want to buy this product: ${product.name}`
                  );
                  window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section style={{ padding: "80px 20px", backgroundColor: "rgba(248,245,235,0.2)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "3rem", fontWeight: 700, textAlign: "center" }}>Trending Now</h2>

        {/* Carousel */}
        <div style={{ position: "relative", overflow: "hidden", marginTop: "32px" }}>
          <div
            style={{
              display: "flex",
              transition: "transform 0.7s ease-in-out",
              transform: `translateX(-${currentSlide * 100}%)`,
            }}
          >
            {Array.from({ length: Math.ceil(trendingProducts.length / 3) }).map((_, slideIndex) => (
              <div key={slideIndex} style={{ minWidth: "100%" }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: window.innerWidth >= 768 ? "repeat(3,1fr)" : "1fr",
                    gap: "32px",
                  }}
                >
                  {trendingProducts
                    .slice(slideIndex * 3, (slideIndex + 1) * 3)
                    .map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Buttons */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "16px",
              marginTop: "24px",
            }}
          >
                {/* Previous Button */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + Math.ceil(trendingProducts.length / 3)) % Math.ceil(trendingProducts.length / 3))}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                border: '2px solid #ecb910ff',
                backgroundColor: 'transparent',
                color: '#f7c319ff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#f3c017ff';
                e.target.style.color = '#000000';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#f1c225ff';
              }}
            >
              ←
            </button>

            {/* Indicators */}
            <div style={{
              display: 'flex',
              gap: '12px'
            }}>
              {Array.from({ length: Math.ceil(trendingProducts.length / 3) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  style={{
                    position: 'relative',
                    width: currentSlide === index ? '32px' : '12px',
                    height: '12px',
                    backgroundColor: currentSlide === index ? '#d4af37' : 'rgba(0, 0, 0, 0.3)',
                    borderRadius: '6px',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.5s ease'
                  }}
                >
                  {currentSlide === index && (
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: '#d4af37',
                      borderRadius: '6px',
                      animation: 'pulse 2s infinite'
                    }} />
                  )}
                </button>
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % Math.ceil(trendingProducts.length / 3))}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                border: '2px solid #f3e40fff',
                backgroundColor: 'transparent',
                color: '#f7d308ff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#f1bc0eff';
                e.target.style.color = '#000000';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#fac61cff';
              }}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingNow;
