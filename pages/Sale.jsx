import React, { useState, useEffect, useRef } from 'react';

const Sale = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('discount');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 5,
    hours: 14,
    minutes: 32,
    seconds: 15
  });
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

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let newSeconds = prev.seconds - 1;
        let newMinutes = prev.minutes;
        let newHours = prev.hours;
        let newDays = prev.days;

        if (newSeconds < 0) {
          newSeconds = 59;
          newMinutes -= 1;
        }
        if (newMinutes < 0) {
          newMinutes = 59;
          newHours -= 1;
        }
        if (newHours < 0) {
          newHours = 23;
          newDays -= 1;
        }

        return {
          days: newDays,
          hours: newHours,
          minutes: newMinutes,
          seconds: newSeconds
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const HeroSection = () => (
    <div style={{
      background: 'linear-gradient(135deg, #dc143c 0%, #8b0000 100%)',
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
        background: 'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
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
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          padding: '8px 20px',
          borderRadius: '25px',
          marginBottom: '24px',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          animation: 'pulse 2s infinite'
        }}>
          <span style={{
            color: '#ffffff',
            fontSize: '0.9rem',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>
            🔥 Limited Time Offer
          </span>
        </div>
        
        <h1 style={{
          fontSize: '4rem',
          fontWeight: '700',
          marginBottom: '24px',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
          lineHeight: '1.1'
        }}>
          MEGA SALE
        </h1>
        
        <p style={{
          fontSize: '1.5rem',
          marginBottom: '40px',
          fontWeight: '600',
          textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
        }}>
          Up to 70% OFF on Luxury Fashion
        </p>
        
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          marginBottom: '40px',
          flexWrap: 'wrap'
        }}>
          {[
            { label: 'Days', value: timeLeft.days },
            { label: 'Hours', value: timeLeft.hours },
            { label: 'Minutes', value: timeLeft.minutes },
            { label: 'Seconds', value: timeLeft.seconds }
          ].map((item, index) => (
            <div key={index} style={{
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              padding: '20px',
              borderRadius: '15px',
              minWidth: '80px',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{
                fontSize: '2rem',
                fontWeight: '700',
                marginBottom: '5px'
              }}>
                {item.value.toString().padStart(2, '0')}
              </div>
              <div style={{
                fontSize: '0.8rem',
                opacity: 0.9,
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
        
        <button style={{
          backgroundColor: '#ffffff',
          color: '#dc143c',
          border: 'none',
          padding: '18px 40px',
          borderRadius: '30px',
          fontSize: '1.1rem',
          fontWeight: '700',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)',
          textTransform: 'uppercase',
          letterSpacing: '1px'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#f0f0f0';
          e.target.style.transform = 'translateY(-3px)';
          e.target.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#ffffff';
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.3)';
        }}
        >
          Shop Sale Now
        </button>
      </div>
    </div>
  );

  const FilterAndSort = () => (
    <div style={{
      backgroundColor: '#f8f9fa',
      padding: '40px 20px',
      borderBottom: '1px solid #e9ecef'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              marginBottom: '15px',
              color: '#333333'
            }}>
              Filter by Category
            </h2>
            
            <div style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap'
            }}>
              {[
                { id: 'all', label: 'All Items' },
                { id: 'clothing', label: 'Clothing' },
                { id: 'footwear', label: 'Footwear' },
                { id: 'accessories', label: 'Accessories' }
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  style={{
                    padding: '10px 20px',
                    border: `2px solid ${activeFilter === filter.id ? '#dc143c' : '#e9ecef'}`,
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    backgroundColor: activeFilter === filter.id ? '#dc143c' : '#ffffff',
                    color: activeFilter === filter.id ? '#ffffff' : '#333333'
                  }}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h2 style={{
              fontSize: '1.2rem',
              fontWeight: '700',
              marginBottom: '15px',
              color: '#333333'
            }}>
              Sort By
            </h2>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '12px 16px',
                border: '2px solid #e9ecef',
                borderRadius: '10px',
                fontSize: '1rem',
                fontWeight: '600',
                backgroundColor: '#ffffff',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="discount">Highest Discount</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const SaleCard = ({ product, index }) => {
    const discountPercent = Math.round(((product.originalPrice - product.salePrice) / product.originalPrice) * 100);
    
    return (
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
          transition: 'all 0.4s ease',
          cursor: 'pointer',
          position: 'relative',
          animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
          border: '3px solid transparent'
        }}
        onClick={() => setSelectedProduct(product)}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
          e.currentTarget.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.15)';
          e.currentTarget.style.borderColor = '#dc143c';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.1)';
          e.currentTarget.style.borderColor = 'transparent';
        }}
      >
        <div style={{
          position: 'absolute',
          top: '15px',
          left: '15px',
          backgroundColor: '#dc143c',
          color: '#ffffff',
          padding: '8px 12px',
          borderRadius: '15px',
          fontSize: '0.9rem',
          fontWeight: '700',
          zIndex: 2,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          boxShadow: '0 4px 15px rgba(220, 20, 60, 0.4)'
        }}>
          -{discountPercent}%
        </div>
        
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
              color: '#dc143c',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              {product.category}
            </span>
            <div style={{
              width: '4px',
              height: '4px',
              backgroundColor: '#dc143c',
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
            alignItems: 'center',
            gap: '12px',
            marginBottom: '16px'
          }}>
            <div style={{
              fontSize: '1.6rem',
              fontWeight: '700',
              color: '#dc143c'
            }}>
              ${product.salePrice}
            </div>
            <div style={{
              fontSize: '1.2rem',
              color: '#999999',
              textDecoration: 'line-through'
            }}>
              ${product.originalPrice}
            </div>
            <div style={{
              fontSize: '0.9rem',
              color: '#28a745',
              fontWeight: '600'
            }}>
              Save ${product.originalPrice - product.salePrice}
            </div>
          </div>
          
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  style={{
                    color: i < product.rating ? '#ffc107' : '#e0e0e0',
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
            
            {product.limitedStock && (
              <div style={{
                fontSize: '0.8rem',
                color: '#dc143c',
                fontWeight: '600',
                backgroundColor: 'rgba(220, 20, 60, 0.1)',
                padding: '4px 8px',
                borderRadius: '8px'
              }}>
                Only {product.stock} left!
              </div>
            )}
          </div>
          
          <button style={{
            width: '100%',
            backgroundColor: '#dc143c',
            color: '#ffffff',
            border: 'none',
            padding: '14px',
            borderRadius: '12px',
            fontSize: '1rem',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            boxShadow: '0 4px 15px rgba(220, 20, 60, 0.3)'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#b91c3c';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#dc143c';
            e.target.style.transform = 'translateY(0)';
          }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    );
  };

  const ProductModal = ({ product, onClose }) => {
    if (!product) return null;

    const discountPercent = Math.round(((product.originalPrice - product.salePrice) / product.originalPrice) * 100);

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
            position: 'absolute',
            top: '20px',
            left: '20px',
            backgroundColor: '#dc143c',
            color: '#ffffff',
            padding: '8px 12px',
            borderRadius: '15px',
            fontSize: '0.9rem',
            fontWeight: '700',
            zIndex: 10
          }}>
            -{discountPercent}% OFF
          </div>
          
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
              Perfect for any occasion with premium materials and craftsmanship.
            </p>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '24px'
            }}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                color: '#dc143c'
              }}>
                ${product.salePrice}
              </div>
              <div style={{
                fontSize: '1.5rem',
                color: '#999999',
                textDecoration: 'line-through'
              }}>
                ${product.originalPrice}
              </div>
              <div style={{
                fontSize: '1.1rem',
                color: '#28a745',
                fontWeight: '600',
                backgroundColor: 'rgba(40, 167, 69, 0.1)',
                padding: '6px 12px',
                borderRadius: '8px'
              }}>
                Save ${product.originalPrice - product.salePrice}
              </div>
            </div>
            
            <button style={{
              width: '100%',
              backgroundColor: '#dc143c',
              color: '#ffffff',
              border: 'none',
              padding: '18px',
              borderRadius: '12px',
              fontSize: '1.2rem',
              fontWeight: '700',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              boxShadow: '0 6px 20px rgba(220, 20, 60, 0.4)'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#b91c3c';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#dc143c';
            }}
            >
              Add to Cart - ${product.salePrice}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const saleProducts = [
    {
      id: 1,
      name: 'Designer Evening Gown',
      category: 'Clothing',
      brand: 'Versace',
      originalPrice: 3999,
      salePrice: 1999,
      rating: 5,
      reviews: 89,
      description: 'Stunning designer evening gown with intricate detailing',
      icon: '👗',
      gradient: ['#ff6b9d', '#c44569'],
      limitedStock: true,
      stock: 3
    },
    {
      id: 2,
      name: 'Luxury Leather Boots',
      category: 'Footwear',
      brand: 'Saint Laurent',
      originalPrice: 1800,
      salePrice: 900,
      rating: 5,
      reviews: 156,
      description: 'Premium leather boots with elegant finishing',
      icon: '👢',
      gradient: ['#8b4513', '#654321'],
      limitedStock: false,
      stock: 15
    },
    {
      id: 3,
      name: 'Gold Chain Necklace',
      category: 'Accessories',
      brand: 'Tiffany & Co',
      originalPrice: 2500,
      salePrice: 1250,
      rating: 5,
      reviews: 67,
      description: '18K gold chain necklace with signature pendant',
      icon: '📿',
      gradient: ['#ffd700', '#ffa500'],
      limitedStock: true,
      stock: 5
    },
    {
      id: 4,
      name: 'Silk Business Suit',
      category: 'Clothing',
      brand: 'Hugo Boss',
      originalPrice: 2200,
      salePrice: 1100,
      rating: 4,
      reviews: 124,
      description: 'Professional silk business suit, perfect fit',
      icon: '👔',
      gradient: ['#2f4f4f', '#696969'],
      limitedStock: false,
      stock: 8
    },
    {
      id: 5,
      name: 'Designer Handbag',
      category: 'Accessories',
      brand: 'Chanel',
      originalPrice: 4500,
      salePrice: 2700,
      rating: 5,
      reviews: 203,
      description: 'Iconic designer handbag with quilted pattern',
      icon: '👜',
      gradient: ['#000000', '#333333'],
      limitedStock: true,
      stock: 2
    },
    {
      id: 6,
      name: 'Athletic Sneakers',
      category: 'Footwear',
      brand: 'Off-White',
      originalPrice: 650,
      salePrice: 390,
      rating: 4,
      reviews: 298,
      description: 'Limited edition athletic sneakers with unique design',
      icon: '👟',
      gradient: ['#1e90ff', '#87ceeb'],
      limitedStock: false,
      stock: 12
    },
    {
      id: 7,
      name: 'Cashmere Sweater',
      category: 'Clothing',
      brand: 'Brunello Cucinelli',
      originalPrice: 1200,
      salePrice: 600,
      rating: 5,
      reviews: 87,
      description: 'Ultra-soft cashmere sweater in neutral tones',
      icon: '🧥',
      gradient: ['#deb887', '#cd853f'],
      limitedStock: false,
      stock: 20
    },
    {
      id: 8,
      name: 'Statement Earrings',
      category: 'Accessories',
      brand: 'Bulgari',
      originalPrice: 1800,
      salePrice: 720,
      rating: 5,
      reviews: 45,
      description: 'Bold statement earrings with precious stones',
      icon: '💎',
      gradient: ['#e8f4fd', '#bde0ff'],
      limitedStock: true,
      stock: 6
    }
  ];

  const filteredProducts = saleProducts.filter(product => {
    if (activeFilter === 'all') return true;
    return product.category.toLowerCase() === activeFilter;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'discount':
        const discountA = ((a.originalPrice - a.salePrice) / a.originalPrice) * 100;
        const discountB = ((b.originalPrice - b.salePrice) / b.originalPrice) * 100;
        return discountB - discountA;
      case 'price-low':
        return a.salePrice - b.salePrice;
      case 'price-high':
        return b.salePrice - a.salePrice;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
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
          
          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.05);
            }
          }
          
          .fade-in-up {
            animation: fadeInUp 0.8s ease-out;
          }
        `}
      </style>
      
      <HeroSection />
      <FilterAndSort />
      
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
          {sortedProducts.map((product, index) => (
            <SaleCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
            color: '#666666'
          }}>
            <h3 style={{
              fontSize: '1.5rem',
              marginBottom: '16px'
            }}>
              No sale items found
            </h3>
            <p>Try adjusting your filter to see more products.</p>
          </div>
        )}
        
        <div style={{
          textAlign: 'center',
          marginTop: '80px',
          padding: '60px 40px',
          background: 'linear-gradient(135deg, #dc143c, #8b0000)',
          borderRadius: '20px',
          color: '#ffffff'
        }}>
          <h3 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            marginBottom: '16px'
          }}>
            Don't Miss Out!
          </h3>
          <p style={{
            marginBottom: '32px',
            lineHeight: '1.6',
            fontSize: '1.2rem',
            opacity: 0.9
          }}>
            Sale ends in {timeLeft.days} days, {timeLeft.hours} hours. Shop now and save big!
          </p>
          <button style={{
            backgroundColor: '#ffffff',
            color: '#dc143c',
            border: 'none',
            padding: '18px 36px',
            borderRadius: '25px',
            fontSize: '1.1rem',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3)',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#f0f0f0';
            e.target.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#ffffff';
            e.target.style.transform = 'translateY(0)';
          }}
          >
            Shop All Sale Items
          </button>
        </div>
      </div>
      
      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </div>
  );
};

export default Sale;
