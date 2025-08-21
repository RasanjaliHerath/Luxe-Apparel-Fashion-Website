import React from 'react';
import { getColorStyle } from './ClothingData';

const ProductCard = ({ 
  product, 
  index, 
  visibleSections, 
  hoveredProduct, 
  setHoveredProduct, 
  likedProducts = new Set(), // <-- default to empty Set
  toggleLike, 
  addToCart 
}) => {
  // Ensure likedProducts is always a Set
  const safeLikedProducts = likedProducts instanceof Set ? likedProducts : new Set();

  return (
    <div
      key={product.id}
      className="product-card animate-scaleIn"
      style={{ 
        animationDelay: `${index * 100}ms`,
        position: 'relative',
        opacity: 1
      }}
      onMouseEnter={() => setHoveredProduct && setHoveredProduct(product.id)}
      onMouseLeave={() => setHoveredProduct && setHoveredProduct(null)}
    >
      {/* Styles omitted for brevity; keep your existing <style> block */}

      {/* Product Image */}
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <img src={product.image} alt={product.name} className="product-image" />

        {/* Overlay Actions */}
        <div className="overlay">
          {/* <button 
            className="icon-button"
            onClick={() => toggleLike && toggleLike(product.id)}
            title="Add to Wishlist"
            style={{
              background: safeLikedProducts.has(product.id) ? '#ef4444' : 'rgba(255, 255, 255, 0.9)',
              color: safeLikedProducts.has(product.id) ? 'white' : '#374151'
            }}
          >
            ❤️
          </button> */}
        </div>

        {/* Badges */}
        <div style={{ position: 'absolute', top: '16px', left: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {product.isNew && <span className="badge badge-new">NEW</span>}
          {product.isSale && <span className="badge badge-sale">SALE</span>}
        </div>

        {/* Quick Size Selector */}
        {hoveredProduct === product.id && (
          <div className="animate-fadeInUp" style={{ position: 'absolute', bottom: '16px', left: '16px', right: '16px' }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              borderRadius: '8px',
              padding: '8px'
            }}>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Quick Size:</div>
              <div style={{ display: 'flex', gap: '4px' }}>
                {product.size.slice(0, 4).map(size => (
                  <button
                    key={size}
                    style={{
                      padding: '4px 8px',
                      fontSize: '12px',
                      background: '#e5e7eb',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.background = '#f59e0b';
                      e.target.style.color = '#000';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = '#e5e7eb';
                      e.target.style.color = '#374151';
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span className="badge badge-brand">{product.brand}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ color: '#f59e0b' }}>⭐</span>
            <span style={{ fontSize: '14px', color: '#6b7280' }}>{product.rating}</span>
            <span style={{ fontSize: '12px', color: '#9ca3af' }}>({product.reviews})</span>
          </div>
        </div>

        <h3 style={{ fontWeight: '600', color: '#1f2937', marginBottom: '8px', transition: 'color 0.3s ease', cursor: 'pointer' }}
            onMouseOver={(e) => e.target.style.color = '#f59e0b'}
            onMouseOut={(e) => e.target.style.color = '#1f2937'}>
          {product.name}
        </h3>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>Rs.{product.price}</span>
            {product.originalPrice && (
              <span style={{ fontSize: '14px', color: '#6b7280', textDecoration: 'line-through' }}>
                Rs.{product.originalPrice}
              </span>
            )}
          </div>
          {product.originalPrice && (
            <span style={{ fontSize: '14px', color: '#10b981', fontWeight: '500' }}>
              Save Rs.{product.originalPrice - product.price}
            </span>
          )}
        </div>

        {/* Color Options */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '12px', color: '#6b7280' }}>Colors:</span>
          <div style={{ display: 'flex', gap: '4px' }}>
            {product.color.slice(0, 3).map((color, i) => (
              <div
                key={i}
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  border: '1px solid #d1d5db',
                  backgroundColor: getColorStyle(color)
                }}
              />
            ))}
            {product.color.length > 3 && (
              <span style={{ fontSize: '12px', color: '#6b7280' }}>+{product.color.length - 3}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
