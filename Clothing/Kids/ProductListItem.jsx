import { getColorStyle } from './ClothingData';

const ProductListItem = ({
  product,
  visibleSections = new Set(['products']),
  hoveredProduct = null,
  setHoveredProduct = () => {},
  likedProducts = new Set(),
  addToCart = () => {},
  toggleLike = () => {}
}) => (
  <div
    key={product.id}
    className={`product-card ${visibleSections.has('products') ? 'animate-slideInLeft' : ''}`}
    style={{ 
      opacity: visibleSections.has('products') ? 1 : 1,
      animationDelay: `${product.id * 100}ms`,
      transform: 'none',
      display: 'flex',
      background: '#1f2937', // dark gray background
      borderRadius: '16px',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.6)',
      overflow: 'hidden',
      color: '#f9fafb' // light text
    }}
    onMouseEnter={() => setHoveredProduct(product.id)}
    onMouseLeave={() => setHoveredProduct(null)}
  >
    {/* Product Image */}
    <div style={{ position: 'relative', width: '200px', height: '200px', flexShrink: 0, overflow: 'hidden' }}>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
        onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
      />
      {/* Overlay Actions */}
      <div className="overlay" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', opacity: 1 }}>
        <button 
          className="icon-button"
          onClick={() => toggleLike(product.id)}
          title="Add to Wishlist"
          style={{
            background: likedProducts.has(product.id) ? '#ef4444' : 'rgba(31, 41, 55, 0.9)',
            color: likedProducts.has(product.id) ? 'white' : '#f9fafb'
          }}
        >
          ❤️
        </button>
      </div>
      {/* Badges */}
      <div style={{ position: 'absolute', top: '8px', left: '8px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 2 }}>
        {product.isNew && (
          <span style={{
            background: '#10b981',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 600,
            textTransform: 'uppercase'
          }}>
            NEW
          </span>
        )}
        {product.isSale && (
          <span style={{
            background: '#ef4444',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 600,
            textTransform: 'uppercase'
          }}>
            SALE
          </span>
        )}
      </div>
      {/* Quick Size Selector */}
      {hoveredProduct === product.id && (
        <div className="animate-fadeInUp" style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          right: '12px'
        }}>
          <div style={{
            background: 'rgba(17, 24, 39, 0.9)', // darker overlay
            backdropFilter: 'blur(10px)',
            borderRadius: '8px',
            padding: '8px',
            color: '#f9fafb'
          }}>
            <div style={{ fontSize: '12px', color: '#d1d5db', marginBottom: '4px' }}>Quick Size:</div>
            <div style={{ display: 'flex', gap: '4px' }}>
              {product.size.slice(0, 4).map(size => (
                <button
                  key={size}
                  style={{
                    padding: '4px 8px',
                    fontSize: '12px',
                    background: '#374151',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    color: '#f9fafb',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.background = '#f59e0b';
                    e.target.style.color = '#000';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.background = '#374151';
                    e.target.style.color = '#f9fafb';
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

    {/* Product Details */}
    <div style={{ flex: 1, padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <span className="badge badge-brand" style={{ color: '#f9fafb' }}>{product.brand}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ color: '#f59e0b' }}>⭐</span>
              <span style={{ fontSize: '14px', color: '#d1d5db' }}>{product.rating}</span>
              <span style={{ fontSize: '12px', color: '#9ca3af' }}>({product.reviews} reviews)</span>
            </div>
          </div>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#f9fafb',
            marginBottom: '8px',
            transition: 'color 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => e.target.style.color = '#f59e0b'}
          onMouseOut={(e) => e.target.style.color = '#f9fafb'}>
            {product.name}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '16px' }}>
            <div>
              <span style={{ fontSize: '14px', color: '#d1d5db' }}>Sizes: </span>
              <span style={{ fontSize: '14px', color: '#f9fafb' }}>{product.size.join(', ')}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '14px', color: '#d1d5db' }}>Colors:</span>
              <div style={{ display: 'flex', gap: '4px' }}>
                {product.color.slice(0, 3).map((color, i) => (
                  <div
                    key={i}
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      border: '1px solid #374151',
                      backgroundColor: getColorStyle(color)
                    }}
                  />
                ))}
                {product.color.length > 3 && (
                  <span style={{ fontSize: '12px', color: '#d1d5db' }}>+{product.color.length - 3}</span>
                )}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
            {product.tags && product.tags.map(tag => (
              <span key={tag} style={{ background: '#374151', color: '#d1d5db', padding: '2px 8px', borderRadius: '12px', fontSize: '12px' }}>
                #{tag}</span>))}
          </div>
        </div>

        <div style={{ textAlign: 'right', marginLeft: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div>
              {product.originalPrice && (
                <div style={{ fontSize: '18px', color: '#9ca3af', textDecoration: 'line-through' }}>
                  Rs.{product.originalPrice}
                </div>
              )}
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f9fafb' }}>
                Rs.{product.price}
              </div>
              {product.originalPrice && (
                <div style={{ fontSize: '14px', color: '#10b981', fontWeight: '500' }}>
                  Save Rs.{product.originalPrice - product.price}
                </div>
              )}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
            <button
              style={{
                padding: '6px 12px',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
              onClick={() => {
                const phoneNumber = 'YOUR_PHONE_NUMBER';
                const message = encodeURIComponent('Hello, I want to buy this product.');
                const url = `https://wa.me/${phoneNumber}?text=${message}`;
                window.open(url, '_blank');
              }}
            >
              Buy
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default ProductListItem;
