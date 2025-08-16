import React, { useState, useEffect, useRef } from 'react';

const NewArrivals = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const HeroSection = () => (
    <div style={{
      background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
      color: '#ffffff',
      padding: '120px 20px 80px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />
      
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2
      }}>
        <div style={{
          display: 'inline-block',
          backgroundColor: 'rgba(212, 175, 55, 0.1)',
          padding: '8px 20px',
          borderRadius: '25px',
          marginBottom: '24px',
          border: '1px solid rgba(212, 175, 55, 0.3)'
        }}>
          <span style={{
            color: '#d4af37',
            fontSize: '0.9rem',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>
            ✨ Fresh Collections
          </span>
        </div>
        
        <h1 style={{
          fontSize: '4rem',
          fontWeight: '700',
          marginBottom: '24px',
          background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: '1.1'
        }}>
          New Arrivals
        </h1>
        <p style={{
          fontSize: '1.3rem',
          marginBottom: '40px',
          color: '#e0e0e0',
          lineHeight: '1.6',
          maxWidth: '700px',
          margin: '0 auto 40px'
        }}>
          Discover the latest luxury fashion pieces, carefully curated from the world's most prestigious designers
        </p>
        
        <button style={{
          backgroundColor: '#d4af37',
          color: '#ffffff',
          border: 'none',
          padding: '18px 40px',
          borderRadius: '30px',
          fontSize: '1.1rem',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 8px 25px rgba(212, 175, 55, 0.4)',
          textTransform: 'uppercase',
          letterSpacing: '1px'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#b8941f';
          e.target.style.transform = 'translateY(-3px)';
          e.target.style.boxShadow = '0 12px 35px rgba(212, 175, 55, 0.5)';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#d4af37';
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 8px 25px rgba(212, 175, 55, 0.4)';
        }}
        >
          Shop New Collection
        </button>
      </div>
    </div>
  );

  const FilterNavigation = () => (
    <div style={{
      backgroundColor: '#f8f9fa',
      padding: '40px 20px',
      borderBottom: '1px solid #e9ecef'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h2 style={{
          fontSize: '1.8rem',
          fontWeight: '700',
          textAlign: 'center',
          marginBottom: '30px',
          color: '#333333'
        }}>
          Filter by Category
        </h2>
        
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '15px',
          flexWrap: 'wrap'
        }}>
          {[
            { id: 'all', label: 'All Items', icon: '✨' },
            { id: 'clothing', label: 'Clothing', icon: '👕' },
            { id: 'footwear', label: 'Footwear', icon: '👟' },
            { id: 'accessories', label: 'Accessories', icon: '👜' },
            { id: 'luxury', label: 'Luxury Items', icon: '💎' }
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              style={{
                padding: '14px 28px',
                border: `2px solid ${activeFilter === filter.id ? '#d4af37' : '#e9ecef'}`,
                borderRadius: '25px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                backgroundColor: activeFilter === filter.id ? '#d4af37' : '#ffffff',
                color: activeFilter === filter.id ? '#ffffff' : '#333333',
                transform: activeFilter === filter.id ? 'scale(1.05)' : 'scale(1)'
              }}
            >
              <span style={{ fontSize: '1.1rem' }}>{filter.icon}</span>
              {filter.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const ProductCard = ({ product, index }) => (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
        transition: 'all 0.4s ease',
        cursor: 'pointer',
        position: 'relative',
        animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
      }}
      onClick={() => setSelectedProduct(product)}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
        e.currentTarget.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.1)';
      }}
    >
      {product.isNew && (
        <div style={{
          position: 'absolute',
          top: '15px',
          left: '15px',
          backgroundColor: '#d4af37',
          color: '#ffffff',
          padding: '6px 12px',
          borderRadius: '15px',
          fontSize: '0.8rem',
          fontWeight: '600',
          zIndex: 2,
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          New
        </div>
      )}
      
      <div style={{
        height: '300px',
        background: `linear-gradient(135deg, ${product.gradient[0]}, ${product.gradient[1]})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          fontSize: '4rem',
          opacity: 0.8
        }}>
          {product.icon}
        </div>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.1) 100%)'
        }} />
      </div>
      
      <div style={{
        padding: '24px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '8px'
        }}>
          <span style={{
            fontSize: '0.8rem',
            color: '#d4af37',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>
            {product.category}
          </span>
          <div style={{
            width: '4px',
            height: '4px',
            backgroundColor: '#d4af37',
            borderRadius: '50%'
          }} />
          <span style={{
            fontSize: '0.8rem',
            color: '#999999',
            fontWeight: '500'
          }}>
            {product.brand}
          </span>
        </div>
        
        <h3 style={{
          fontSize: '1.3rem',
          fontWeight: '700',
          marginBottom: '8px',
          color: '#333333',
          lineHeight: '1.3'
        }}>
          {product.name}
        </h3>
        
        <p style={{
          color: '#666666',
          fontSize: '0.9rem',
          lineHeight: '1.5',
          marginBottom: '16px'
        }}>
          {product.description}
        </p>
        
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{
            fontSize: '1.4rem',
            fontWeight: '700',
            color: '#d4af37'
          }}>
            ${product.price}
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
                  color: i < product.rating ? '#d4af37' : '#e0e0e0',
                  fontSize: '1rem'
                }}
              >
                ★
              </span>
            ))}
            <span style={{
              fontSize: '0.8rem',
              color: '#999999',
              marginLeft: '8px'
            }}>
              ({product.reviews})
            </span>
          </div>
        </div>
        
        <button style={{
          width: '100%',
          marginTop: '16px',
          backgroundColor: 'transparent',
          color: '#d4af37',
          border: '2px solid #d4af37',
          padding: '12px',
          borderRadius: '10px',
          fontSize: '0.9rem',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#d4af37';
          e.target.style.color = '#ffffff';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = 'transparent';
          e.target.style.color = '#d4af37';
        }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );

  const ProductModal = ({ product, onClose }) => {
    if (!product) return null;

    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px'
      }}
      onClick={onClose}
      >
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          maxWidth: '600px',
          width: '100%',
          maxHeight: '80vh',
          overflow: 'auto',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: '#666666',
              zIndex: 10
            }}
          >
            ✕
          </button>
          
          <div style={{
            height: '300px',
            background: `linear-gradient(135deg, ${product.gradient[0]}, ${product.gradient[1]})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '20px 20px 0 0'
          }}>
            <div style={{ fontSize: '6rem', opacity: 0.9 }}>
              {product.icon}
            </div>
          </div>
          
          <div style={{ padding: '40px' }}>
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '16px',
              color: '#333333'
            }}>
              {product.name}
            </h2>
            
            <p style={{
              color: '#666666',
              lineHeight: '1.6',
              marginBottom: '24px',
              fontSize: '1.1rem'
            }}>
              {product.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '20px',
              marginBottom: '24px'
            }}>
              <div>
                <h4 style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  marginBottom: '8px',
                  color: '#333333'
                }}>
                  Category
                </h4>
                <p style={{ color: '#666666' }}>{product.category}</p>
              </div>
              <div>
                <h4 style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  marginBottom: '8px',
                  color: '#333333'
                }}>
                  Brand
                </h4>
                <p style={{ color: '#666666' }}>{product.brand}</p>
              </div>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '24px'
            }}>
              <div style={{
                fontSize: '2rem',
                fontWeight: '700',
                color: '#d4af37'
              }}>
                ${product.price}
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
                      color: i < product.rating ? '#d4af37' : '#e0e0e0',
                      fontSize: '1.2rem'
                    }}
                  >
                    ★
                  </span>
                ))}
                <span style={{
                  fontSize: '1rem',
                  color: '#999999',
                  marginLeft: '12px'
                }}>
                  ({product.reviews} reviews)
                </span>
              </div>
            </div>
            
            <button style={{
              width: '100%',
              backgroundColor: '#d4af37',
              color: '#ffffff',
              border: 'none',
              padding: '16px',
              borderRadius: '12px',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#b8941f';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#d4af37';
            }}
            >
              Add to Cart - ${product.price}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const products = [
    {
      id: 1,
      name: 'Silk Evening Dress',
      category: 'Clothing',
      brand: 'Valentino',
      price: 2599,
      rating: 5,
      reviews: 124,
      description: 'Elegant silk evening dress with intricate beadwork',
      icon: '👗',
      gradient: ['#ff6b9d', '#c44569'],
      isNew: true
    },
    {
      id: 2,
      name: 'Italian Leather Boots',
      category: 'Footwear',
      brand: 'Gucci',
      price: 1299,
      rating: 5,
      reviews: 89,
      description: 'Handcrafted Italian leather boots with premium finish',
      icon: '👢',
      gradient: ['#8b4513', '#654321'],
      isNew: true
    },
    {
      id: 3,
      name: 'Diamond Tennis Bracelet',
      category: 'Accessories',
      brand: 'Cartier',
      price: 4999,
      rating: 5,
      reviews: 45,
      description: 'Exquisite diamond tennis bracelet in 18k white gold',
      icon: '💎',
      gradient: ['#e8f4fd', '#bde0ff'],
      isNew: true
    },
    {
      id: 4,
      name: 'Cashmere Coat',
      category: 'Clothing',
      brand: 'Burberry',
      price: 3299,
      rating: 5,
      reviews: 156,
      description: 'Luxurious cashmere coat with signature check lining',
      icon: '🧥',
      gradient: ['#deb887', '#cd853f'],
      isNew: true
    },
    {
      id: 5,
      name: 'Swiss Luxury Watch',
      category: 'Accessories',
      brand: 'Rolex',
      price: 12999,
      rating: 5,
      reviews: 78,
      description: 'Precision Swiss timepiece with automatic movement',
      icon: '⌚',
      gradient: ['#ffd700', '#ffa500'],
      isNew: true
    },
    {
      id: 6,
      name: 'Designer Sneakers',
      category: 'Footwear',
      brand: 'Balenciaga',
      price: 850,
      rating: 4,
      reviews: 203,
      description: 'Contemporary designer sneakers with modern aesthetics',
      icon: '👟',
      gradient: ['#1e90ff', '#87ceeb'],
      isNew: true
    },
    {
      id: 7,
      name: 'Silk Scarf Collection',
      category: 'Accessories',
      brand: 'Hermès',
      price: 450,
      rating: 5,
      reviews: 167,
      description: 'Hand-printed silk scarf with artistic patterns',
      icon: '🧣',
      gradient: ['#ff69b4', '#ffc0cb'],
      isNew: false
    },
    {
      id: 8,
      name: 'Tailored Suit',
      category: 'Clothing',
      brand: 'Armani',
      price: 2799,
      rating: 5,
      reviews: 92,
      description: 'Perfectly tailored suit crafted from premium wool',
      icon: '👔',
      gradient: ['#2f4f4f', '#696969'],
      isNew: false
    }
  ];

  const filteredProducts = products.filter(product => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'luxury') return product.price > 2000;
    return product.category.toLowerCase() === activeFilter;
  });

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#ffffff'
    }}>
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .fade-in-up {
            animation: fadeInUp 0.8s ease-out;
          }
        `}
      </style>
      
      <HeroSection />
      <FilterNavigation />
      
      <div 
        ref={sectionRef}
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '80px 20px'
        }}
        className={isVisible ? 'fade-in-up' : ''}
      >
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '30px'
        }}>
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
            color: '#666666'
          }}>
            <h3 style={{
              fontSize: '1.5rem',
              marginBottom: '16px'
            }}>
              No items found
            </h3>
            <p>Try adjusting your filter to see more products.</p>
          </div>
        )}
        
        <div style={{
          textAlign: 'center',
          marginTop: '80px',
          padding: '60px 40px',
          backgroundColor: '#f8f9fa',
          borderRadius: '20px',
          border: '1px solid #e9ecef'
        }}>
          <h3 style={{
            fontSize: '2rem',
            fontWeight: '700',
            marginBottom: '16px',
            color: '#333333'
          }}>
            More Collections Coming Soon
          </h3>
          <p style={{
            color: '#666666',
            marginBottom: '32px',
            lineHeight: '1.6',
            fontSize: '1.1rem'
          }}>
            Stay updated with our latest arrivals and exclusive collections
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '16px',
            flexWrap: 'wrap'
          }}>
            <button style={{
              backgroundColor: '#d4af37',
              color: '#ffffff',
              border: 'none',
              padding: '16px 32px',
              borderRadius: '25px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#b8941f';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#d4af37';
              e.target.style.transform = 'translateY(0)';
            }}
            >
              Subscribe to Updates
            </button>
            <button style={{
              backgroundColor: 'transparent',
              color: '#d4af37',
              border: '2px solid #d4af37',
              padding: '14px 30px',
              borderRadius: '25px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#d4af37';
              e.target.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#d4af37';
            }}
            >
              View All Collections
            </button>
          </div>
        </div>
      </div>
      
      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </div>
  );
};

export default NewArrivals;
