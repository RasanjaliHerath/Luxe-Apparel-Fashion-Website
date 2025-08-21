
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
    onMouseLeave={() => setHoveredProduct(null)}>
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
    <div className="overlay">
          <button 
            className="icon-button"
            onClick={() => toggleLike(product.id)}
            title="Add to Wishlist"
            style={{
              background: likedProducts.has(product.id) ? '#ef4444' : 'rgba(255, 255, 255, 0.1)',
              color: likedProducts.has(product.id) ? 'white' : '#f3f4f6'
            }}
          >
            ❤️
          </button>
        </div>

    {/* Product Details */}
    <div style={{ flex: 1, padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <span className="badge badge-brand">{product.brand}</span>
            <span className="badge" style={{ background: '#dbeafe', color: '#1e40af' }}>{product.category}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ color: '#f59e0b' }}>⭐</span>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>{product.rating}</span>
              <span style={{ fontSize: '12px', color: '#9ca3af' }}>({product.reviews} reviews)</span>
            </div>
          </div>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#f2f4f7ff',
            marginBottom: '8px',
            transition: 'color 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => e.target.style.color = '#f59e0b'}
          onMouseOut={(e) => e.target.style.color = '#f7f9fcff'}>
            {product.name}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '16px' }}>
            <div>
              <span style={{ fontSize: '14px', color: '#b9bdc5ff' }}>Sizes: </span>
              <span style={{ fontSize: '14px', color: '#84868aff' }}>{product.size.join(', ')}</span>
            </div>
            <div>
              <span style={{ fontSize: '14px', color: '#e1e2e6ff' }}>Colors: </span>
              <span style={{ fontSize: '14px', color: '#939597ff' }}>{product.color.join(', ')}</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
            {product.tags && product.tags.map(tag => (
              <span key={tag} className="badge" style={{ background: '#f3f4f6', color: '#6b7280' }}>
                #{tag}</span>))}
          </div>
        </div>
        <div style={{ textAlign: 'right', marginLeft: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div>
              {product.originalPrice && (
                <div style={{ fontSize: '18px', color: '#c5c8cfff', textDecoration: 'line-through' }}>
                  Rs.{product.originalPrice}
                </div>
              )}
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#dde0e4ff' }}>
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
            {/* <button 
              className="luxury-button"
              onClick={() => addToCart(product.id)}
            >
              Add to Cart
            </button> */}
            {/* <button 
              onClick={() => toggleLike(product.id)}
              className="icon-button"
              style={{
                background: likedProducts.has(product.id) ? '#ef4444' : '#f3f4f6',
                color: likedProducts.has(product.id) ? 'white' : '#374151'
              }}
            >
              ❤️
            </button> */}
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default ProductListItem;
