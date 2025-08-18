import React, { useState, useEffect } from 'react';
import Bag from "../assets/Bag.webp";
import Frock from "../assets/Frock.webp";
import Shoes from "../assets/ShoesT.webp";
import Ring from "../assets/Ring.webp";
import Coat from "../assets/Coat.webp";
import Watch from "../assets/Watch.webp";

const TrendingNow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const trendingProducts = [
    {
      id: 1,
      name: "Premium Silk Dress",
      price: "Rs.104,999.00",
      originalPrice: "150,000.00",
      brand: "ZARA",
      rating: 4.9,
      isNew: true,
      image: Frock
    },
    {
      id: 2,
      name: "Air Max Collection",
      price: "Rs.7 499.00",
      originalPrice: null,
      brand: "NIKE",
      rating: 4.8,
      isNew: false,
      image: Shoes
    },
    {
      id: 3,
      name: "Diamond Jewelry",
      price: "Rs.390,899.00",
      originalPrice: "Rs.480,700.00",
      brand: "LUXURY",
      rating: 5.0,
      isNew: true,
      image: Ring
    },
    {
      id: 4,
      name: "Cashmere Coat",
      price: "Rs.210,199.00",
      originalPrice: null,
      brand: "H&M",
      rating: 4.7,
      isNew: false,
      image: Coat
    },
    {
      id: 5,
      name: "Quilted Handbag",
      price: "Rs.138,999.00",
      originalPrice: "Rs.168,490.00",
      brand: "DESIGNER",
      rating: 4.9,
      isNew: true,
      image: Bag
    },
    {
      id: 6,
      name: "Luxury Watch",
      price: "Rs.270 000.00",
      originalPrice: "Rs.300 000.00",
      brand: "ROLEX",
      rating: 5.0,
      isNew: true,
      image: Watch
    }
  ];

  // Auto-rotate trending products
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(trendingProducts.length / 3));
    }, 4000);
    return () => clearInterval(timer);
  }, [trendingProducts.length]);

  const ProductCard = ({ product }) => (
    <div
      style={{
        cursor: 'pointer',
        transition: 'all 0.5s ease',
        transform: hoveredProduct === product.id ? 'scale(1.05)' : 'scale(1)'
      }}
      onMouseEnter={() => setHoveredProduct(product.id)}
      onMouseLeave={() => setHoveredProduct(null)}
    >
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: hoveredProduct === product.id 
          ? '0 25px 50px rgba(212, 175, 55, 0.3)' 
          : '0 10px 30px rgba(0, 0, 0, 0.1)',
        transition: 'all 0.5s ease',
        border: '1px solid #f0f0f0'
      }}>
        {/* Product Image */}
        <div style={{
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div
            style={{
              aspectRatio: '4/5',
              backgroundImage: `url('${product.image}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              transition: 'transform 0.7s ease',
              transform: hoveredProduct === product.id ? 'scale(1.1)' : 'scale(1)'
            }}
          />

          {/* Overlay with interactive buttons */}
          {/* <div style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            opacity: hoveredProduct === product.id ? 1 : 0,
            transition: 'opacity 0.5s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px'
          }}>
            <button style={{
              backgroundColor: '#ffffff',
              color: '#000000',
              border: 'none',
              padding: '10px 12px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              transform: hoveredProduct === product.id ? 'translateY(0)' : 'translateY(-16px)',
              transitionDelay: '100ms'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#d4af37'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#ffffff'}
            >
              🛍️ Add to Cart
            </button>
            <button style={{
              backgroundColor: 'transparent',
              color: '#ffffff',
              border: '2px solid #ffffff',
              padding: '10px 12px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              transform: hoveredProduct === product.id ? 'translateY(0)' : 'translateY(-16px)',
              transitionDelay: '200ms'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#ffffff';
              e.target.style.color = '#000000';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#ffffff';
            }}
            >
              ❤️ Wishlist
            </button>
          </div> */}

          {/* Badges */}
          {product.isNew && (
            <div style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              backgroundColor: '#d4af37',
              color: '#000000',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              animation: 'pulse 2s infinite'
            }}>
              ✨ New
            </div>
          )}
          {product.originalPrice && (
            <div style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              backgroundColor: '#000000',
              color: '#ffffff',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '600'
            }}>
              Sale
            </div>
          )}
        </div>

        {/* Product Info */}
        <div style={{
          padding: '24px',
          background: 'linear-gradient(to bottom, #ffffff, rgba(248, 245, 235, 0.2))'
        }}>
          {/* Brand and Rating */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '16px'
          }}>
            <div style={{
              backgroundColor: 'rgba(212, 175, 55, 0.1)',
              color: '#eebb15ff',
              padding: '4px 8px',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: '600',
              border: '1px solid rgba(212, 175, 55, 0.3)'
            }}>
              {product.brand}
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  style={{
                    color: i < Math.floor(product.rating) ? '#f3c11cff' : '#e0e0e0',
                    fontSize: '12px'
                  }}
                >
                  ★
                </span>
              ))}
              <span style={{
                fontSize: '12px',
                color: 'rgba(0, 0, 0, 0.7)',
                marginLeft: '4px'
              }}>
                {product.rating}
              </span>
            </div>
          </div>

          {/* Product Name */}
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: hoveredProduct === product.id ? '#f1bd0fff' : '#000000',
            marginBottom: '16px',
            transition: 'color 0.3s ease'
          }}>
            {product.name}
          </h3>

          {/* Price and Animation */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <span style={{
                fontSize: '20px',
                fontWeight: '700',
                color: '#000000'
              }}>
                {product.price}
              </span>
              {product.originalPrice && (
                <span style={{
                  fontSize: '14px',
                  color: 'rgba(0, 0, 0, 0.5)',
                  textDecoration: 'line-through'
                }}>
                  {product.originalPrice}
                </span>
              )}
            </div>
            {hoveredProduct === product.id && (
              <div style={{
                display: 'flex',
                gap: '4px',
                animation: 'fadeIn 0.3s ease'
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: '#f0bc12ff',
                  borderRadius: '50%'
                }} />
                <div style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: '#f8c41bff',
                  borderRadius: '50%'
                }} />
                <div style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: '#ebb914ff',
                  borderRadius: '50%'
                }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section style={{
      padding: '80px 20px',
      backgroundColor: 'rgba(248, 245, 235, 0.2)'
    }}>
      <style>
        {`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
          }
          
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}
      </style>
      
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 16px'
      }}>
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '64px'
        }}>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: '700',
            color: '#000000',
            marginBottom: '16px',
            lineHeight: '1.2'
          }}>
            Trending Now
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: 'rgba(0, 0, 0, 0.7)',
            maxWidth: '512px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Handpicked selections from our fashion experts
          </p>
        </div>

        {/* Carousel Container */}
        <div style={{
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Slides */}
          <div style={{
            display: 'flex',
            transition: 'transform 0.7s ease-in-out',
            transform: `translateX(-${currentSlide * 100}%)`
          }}>
            {Array.from({ length: Math.ceil(trendingProducts.length / 3) }).map((_, slideIndex) => (
              <div key={slideIndex} style={{
                minWidth: '100%'
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: window.innerWidth >= 768 ? 'repeat(3, 1fr)' : '1fr',
                  gap: '32px',
                  padding: '0 16px'
                }}>
                  {trendingProducts.slice(slideIndex * 3, (slideIndex + 1) * 3).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* Carousel Controls */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: '48px',
            gap: '32px'
          }}>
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
