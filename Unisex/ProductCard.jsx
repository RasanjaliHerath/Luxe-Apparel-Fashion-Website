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

  // Fix image URL
  const baseURL = "http://localhost/fa_web/";
  const imageURL = product.image?.startsWith('http') ? product.image : `${baseURL}${product.image}`;

  // Normalize label
  const productLabel = product.label ? product.label.toLowerCase() : null;

  // Ensure price values
  const price = Number(product.price) || 0;
  const originalPrice = product.originalprice && Number(product.originalprice) > 0 ? Number(product.originalprice) : null;

  return (
   <div
  key={product.id}
  className="product-card animate-scaleIn"
  style={{ 
    animationDelay: `${index * 100}ms`,
    position: 'relative',
    opacity: 1,
    width: '100%',         // 👈 make all cards take full grid cell width
    maxWidth: '320px',     // 👈 cap width so they don’t grow too wide
    margin: '0 auto'       // 👈 center single cards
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
          height: 280px;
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
        .badge-stock {
          font-size: 12px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 8px;
          text-transform: capitalize;
        }
        .stock-in {
          background: #d1fae5;
          color: #065f46;
        }
        .stock-low {
          background: #fef3c7;
          color: #92400e;
        }
        .stock-out {
          background: #fee2e2;
          color: #991b1b;
        }
      `}</style>

      {/* Product Image + Badges */}
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <img
  src={imageURL}
  alt={product.name}
  className="product-image"
  style={{
    width: '100%',
    height: '350px',       // increase height
    objectFit: 'contain',  // show entire image without cropping
    transition: 'transform 0.7s ease',
  }}
/>
{/* Trending Badge */}
{product.is_trending === "1" || product.is_trending === 1 ? (
  <span className="absolute top-2 right-2 bg-orange-600 text-white text-xs px-2 py-1 rounded-md">
    🔥 Trending
  </span>
) : null}

        <div style={{ position: 'absolute', top: '16px', left: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {productLabel === "new" && <span className="badge badge-new">NEW</span>}
          {productLabel === "sale" && <span className="badge badge-sale">SALE</span>}
        </div>
      </div>

      {/* Product Info */}
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          {/* Brand optional */}
          {product.brand ? (
            <span className="badge badge-brand">{product.brand}</span>
          ) : <div></div>}

          {/* Stock Label always visible */}
          {product.stock && (
            <span className={`badge-stock ${
              product.stock === "In Stock" ? "stock-in" :
              product.stock === "Low Stock" ? "stock-low" : "stock-out"
            }`}>
              {product.stock}
            </span>
          )}
        </div>

        <h3 style={{ fontWeight: '600', color: '#1f2937', marginBottom: '8px', transition: 'color 0.3s ease', cursor: 'pointer' }}
          onMouseOver={(e) => e.target.style.color = '#f59e0b'}
          onMouseOut={(e) => e.target.style.color = '#1f2937'}>
          {product.name}
        </h3>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>Rs.{price}.00</span>
            {originalPrice && (
              <span style={{ fontSize: '14px', color: '#6b7280', textDecoration: 'line-through' }}>
                Rs.{originalPrice}.00
              </span>
            )}
          </div>
          {originalPrice && (
            <span style={{ fontSize: '14px', color: '#10b981', fontWeight: '500' }}>
              Save Rs.{originalPrice - price}.00
            </span>
          )}
        </div>
      </div>

      {/* Buy Button */}
      <div style={{ display: 'flex', gap: '4px', animation: 'fadeIn 0.3s ease' }}>
        <button
          style={{
            padding: '6px 12px',
            backgroundColor: '#eb130bff',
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
  );
};

export default ProductCard;
