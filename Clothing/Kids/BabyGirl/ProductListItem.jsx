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
      opacity: 1,
      animationDelay: `${product.id * 100}ms`,
      transform: 'none',
      display: 'flex',
      background: '#1f2937', // dark card
      borderRadius: '16px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.6)',
      overflow: 'hidden',
      color: '#f9fafb', // default text color
      transition: 'all 0.3s ease'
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
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.4)',
        transition: 'background 0.3s ease'
      }}>
        <button 
          className="icon-button"
          onClick={() => toggleLike(product.id)}
          title="Add to Wishlist"
          style={{
            background: likedProducts.has(product.id) ? '#ef4444' : 'rgba(255, 255, 255, 0.1)',
            color: likedProducts.has(product.id) ? '#f9fafb' : '#f9fafb',
            borderRadius: '50%',
            width: '48px',
            height: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          ❤️
        </button>
      </div>

      {/* Badges */}
      <div style={{ position: 'absolute', top: '8px', left: '8px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 2 }}>
        {product.isNew && (
          <span
            style={{
              background: '#10b981',
              color: '#f9fafb',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 600,
              textTransform: 'uppercase'
            }}
          >
            NEW
          </span>
        )}
        {product.isSale && (
          <span
            style={{
              background: '#ef4444',
              color: '#f9fafb',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 600,
              textTransform: 'uppercase'
            }}
          >
            SALE
          </span>
        )}
      </div>

      {/* Quick Size Selector */}
      {hoveredProduct === product.id && (
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          right: '12px'
        }}>
          <div style={{
            background: 'rgba(31,41,55,0.9)', // dark overlay
            backdropFilter: 'blur(10px)',
            borderRadius: '8px',
            padding: '8px'
          }}>
            <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>Quick Size:</div>
            <div style={{ display: 'flex', gap: '4px' }}>
              {product.size.slice(0, 4).map(size => (
                <button
                  key={size}
                  style={{
                    padding: '4px 8px',
                    fontSize: '12px',
                    background: '#374151',
                    color: '#f9fafb',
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
            <span style={{ background: '#374151', color: '#f9fafb', padding: '4px 8px', borderRadius: '12px', fontSize: '12px' }}>
              {product.brand}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ color: '#f59e0b' }}>⭐</span>
              <span style={{ fontSize: '14px', color: '#9ca3af' }}>{product.rating}</span>
              <span style={{ fontSize: '12px', color: '#6b7280' }}>({product.reviews} reviews)</span>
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
              <span style={{ fontSize: '14px', color: '#9ca3af' }}>Sizes: </span>
              <span style={{ fontSize: '14px', color: '#f9fafb' }}>{product.size.join(', ')}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '14px', color: '#9ca3af' }}>Colors:</span>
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
                  <span style={{ fontSize: '12px', color: '#9ca3af' }}>+{product.color.length - 3}</span>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
            {product.tags && product.tags.map(tag => (
              <span key={tag} style={{ background: '#374151', color: '#f9fafb', padding: '4px 8px', borderRadius: '12px', fontSize: '12px' }}>
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & Buy Button */}
        <div style={{ textAlign: 'right', marginLeft: '24px' }}>
          <div style={{ marginBottom: '16px' }}>
            {product.originalPrice && (
              <div style={{ fontSize: '18px', color: '#6b7280', textDecoration: 'line-through' }}>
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

          <button
            style={{
              padding: '6px 12px',
              backgroundColor: '#22c55e',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#16a34a'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#22c55e'}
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
);

export default ProductListItem;
