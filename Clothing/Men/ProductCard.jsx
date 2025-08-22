import { getColorStyle } from './ClothingData';

const ProductCard = ({ 
  product, 
  index = 0, 
  visibleSections, 
  hoveredProduct = null, 
  setHoveredProduct = () => {}, 
  likedProducts = new Set(), 
  toggleLike = () => {}, 
  addToCart = () => {} 
}) => {
  return (
    <div
      key={product.id}
      className="product-card animate-scaleIn"
      style={{ 
        animationDelay: `${index * 100}ms`,
        position: 'relative',
        opacity: 1 // Always visible
      }}
      onMouseEnter={() => setHoveredProduct(product.id)}
      onMouseLeave={() => setHoveredProduct(null)}
    >
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-scaleIn { animation: scaleIn 0.6s ease-out forwards; }
        .product-card {
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          transition: all 0.5s ease;
          cursor: pointer;
        }
        .product-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }
        .product-image {
          width: 100%;
          height: 300px;
          object-fit: cover;
          transition: transform 0.7s ease;
        }
        .product-card:hover .product-image {
          transform: scale(1.1);
        }
        .badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
        }
        .badge-new {
          background: #10b981;
          color: white;
        }
        .badge-sale {
          background: #ef4444;
          color: white;
        }
        .badge-brand {
          background: #e5e7eb;
          color: #374151;
        }
        .icon-button {
          width: 48px;
          height: 48px;
          border: none;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }
        .icon-button:hover {
          background: #f59e0b;
          color: #000;
          transform: scale(1.1);
        }
        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          opacity: 1;
          transition: opacity 0.5s ease;
        }
        .product-card:hover .overlay {
          opacity: 1;
        }
      `}</style>

      {/* Product Image */}
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <img src={product.image} alt={product.name} className="product-image" />

        {/* Overlay Actions */}
        <div className="overlay">
          {/* <button className="icon-button" onClick={() => addToCart(product.id)} title="Add to Cart">🛒</button> */}
          <button 
            className="icon-button"
            onClick={() => toggleLike(product.id)}
            title="Add to Wishlist"
            style={{
              background: likedProducts.has(product.id) ? '#ef4444' : 'rgba(255, 255, 255, 0.9)',
              color: likedProducts.has(product.id) ? 'white' : '#374151'
            }}
          >
            ❤️
          </button>
          {/* <button className="icon-button" title="Quick View">👁️</button> */}
        </div>

        {/* Badges */}
        <div style={{ position: 'absolute', top: '16px', left: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {product.isNew && <span className="badge badge-new">NEW</span>}
          {product.isSale && <span className="badge badge-sale">SALE</span>}
        </div>

        {/* Quick Size Selector */}
        {hoveredProduct === product.id && (
          <div className="animate-fadeInUp" style={{
            position: 'absolute',
            bottom: '16px',
            left: '16px',
            right: '16px'
          }}>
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

        <h3 style={{ 
          fontWeight: '600', 
          color: '#1f2937', 
          marginBottom: '8px',
          transition: 'color 0.3s ease',
          cursor: 'pointer'
        }}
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
                      <div style={{
  display: 'flex',
  gap: '4px',
  animation: 'fadeIn 0.3s ease'
}}>
  <button
    style={{
      padding: '6px 12px',
      backgroundColor: '#eb130bff', // WhatsApp green
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontWeight: 'bold',
    }}
    onClick={() => {
      const phoneNumber = 'YOUR_PHONE_NUMBER'; // e.g., '919876543210' with country code but no '+'
      const message = encodeURIComponent('Hello, I want to buy this product.');
      const url = `https://wa.me/${phoneNumber}?text=${message}`;
      window.open(url, '_blank');
    }}
  >
    Buy 
  </button>
</div>
    </div>
  );
};

export default ProductCard;
