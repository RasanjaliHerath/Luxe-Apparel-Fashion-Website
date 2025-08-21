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
      background: '#1f2937',   // dark card background
      color: '#f3f4f6'         // light text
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
      <div style={{ position: 'absolute', top: '8px', left: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {product.isNew && <span className="badge badge-new">NEW</span>}
        {product.isSale && <span className="badge badge-sale">SALE</span>}
      </div>
    </div>

    {/* Product Details */}
    <div style={{ flex: 1, padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <span className="badge badge-brand">{product.brand}</span>
            <span className="badge" style={{ background: '#374151', color: '#f3f4f6' }}>{product.category}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ color: '#f59e0b' }}>⭐</span>
              <span style={{ fontSize: '14px', color: '#d1d5db' }}>{product.rating}</span>
              <span style={{ fontSize: '12px', color: '#9ca3af' }}>({product.reviews} reviews)</span>
            </div>
          </div>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#f3f4f6',   // dark theme text
            marginBottom: '8px',
            transition: 'color 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => e.target.style.color = '#f59e0b'}
          onMouseOut={(e) => e.target.style.color = '#f3f4f6'}>
            {product.name}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '16px' }}>
            <div>
              <span style={{ fontSize: '14px', color: '#d1d5db' }}>Sizes: </span>
              <span style={{ fontSize: '14px', color: '#f3f4f6' }}>{product.size.join(', ')}</span>
            </div>
            <div>
              <span style={{ fontSize: '14px', color: '#d1d5db' }}>Colors: </span>
              <span style={{ fontSize: '14px', color: '#f3f4f6' }}>{product.color.join(', ')}</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
            {product.tags && product.tags.map(tag => (
              <span key={tag} className="badge" style={{ background: '#374151', color: '#f3f4f6' }}>#{tag}</span>
            ))}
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
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f3f4f6' }}>
                Rs.{product.price}
              </div>
              {product.originalPrice && (
                <div style={{ fontSize: '14px', color: '#10b981', fontWeight: '500' }}>
                  Save Rs.{product.originalPrice - product.price}
                </div>
              )}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              onClick={() => toggleLike(product.id)}
              className="icon-button"
              style={{
                background: likedProducts.has(product.id) ? '#ef4444' : 'rgba(255,255,255,0.1)',
                color: likedProducts.has(product.id) ? 'white' : '#f3f4f6'
              }}
            >
              ❤️
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default ProductListItem;
