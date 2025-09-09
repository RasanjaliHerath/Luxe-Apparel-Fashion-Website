import { getColorStyle } from './ClothingData';

const ProductCard = ({
  product,
  index = 0,
  hoveredProduct = null,
  setHoveredProduct = () => {},
  likedProducts = new Set(),
  toggleLike = () => {},
}) => {
  const sizes = Array.isArray(product.size) ? product.size : [];
  const colors = Array.isArray(product.color) ? product.color : [];

  const baseURL = "http://localhost/fa_web/";
  const imageURL = product.image?.startsWith('http')
    ? product.image
    : `${baseURL}${product.image || 'placeholder.png'}`;

  const price = Number(product.price) || 0;
  const originalPrice = Number(product.originalprice) || 0;

  // Correct ENUM-based stock logic
  let stockLabel = product.stock || 'In Stock';
  let stockClass = '';
  switch(stockLabel) {
    case 'Out of Stock':
      stockClass = 'stock-out';
      break;
    case 'Low Stock':
      stockClass = 'stock-low';
      break;
    case 'In Stock':
    default:
      stockClass = 'stock-in';
  }

  const productLabel = product.label ? product.label.toLowerCase() : null;

  return (
    <div
      key={product.id}
      className="product-card animate-scaleIn"
      style={{
        animationDelay: `${index * 100}ms`,
        position: 'relative',
        opacity: 1,
        width: '100%',
        maxWidth: '320px',
        margin: '0 auto'
      }}
      onMouseEnter={() => setHoveredProduct(product.id)}
      onMouseLeave={() => setHoveredProduct(null)}
    >
      <style>{`
        .product-card { background: white; border-radius: 16px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow: hidden; transition: all 0.5s ease; cursor: pointer; }
        .product-card:hover { transform: translateY(-8px) scale(1.02); box-shadow: 0 20px 40px rgba(0,0,0,0.15); }
        .product-image { width: 100%; height: 280px; object-fit: cover; transition: transform 0.7s ease; }
        .product-card:hover .product-image { transform: scale(1.1); }
        .badge { padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; text-transform: uppercase; }
        .badge-new { background: #10b981; color: white; }
        .badge-sale { background: #ef4444; color: white; }
        .badge-brand { background: #e5e7eb; color: #374151; }
        .badge-stock { font-size: 12px; font-weight: 600; padding: 2px 8px; border-radius: 8px; text-transform: capitalize; }
        .stock-in { background: #d1fae5; color: #065f46; }
        .stock-low { background: #fef3c7; color: #92400e; }
        .stock-out { background: #fee2e2; color: #991b1b; }
      `}</style>

      {/* Image + Badges */}
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <img src={imageURL} alt={product.name || 'Product'} className="product-image" />

        {/* NEW / SALE badges */}
        <div style={{ position: 'absolute', top: '16px', left: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {productLabel === "new" && <span className="badge badge-new">NEW</span>}
          {productLabel === "sale" && <span className="badge badge-sale">SALE</span>}
        </div>
      </div>

      {/* Product Info */}
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span className="badge badge-brand">{product.brand || 'Brand'}</span>
          <span className={`badge-stock ${stockClass}`}>{stockLabel}</span>
        </div>

        <h3 style={{ fontWeight: '600', color: '#1f2937', marginBottom: '8px', cursor: 'pointer' }}
            onMouseOver={e => e.target.style.color = '#f59e0b'}
            onMouseOut={e => e.target.style.color = '#1f2937'}>
          {product.name}
        </h3>

        {/* Price */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
            <span style={{ fontSize:'18px', fontWeight:'bold', color:'#1f2937' }}>Rs.{price}.00</span>
            {originalPrice > price && <span style={{ fontSize:'14px', color:'#6b7280', textDecoration:'line-through'}}>Rs.{originalPrice}.00</span>}
          </div>
          {originalPrice > price && <span style={{ fontSize:'14px', color:'#10b981', fontWeight:'500'}}>Save Rs.{originalPrice - price}.00</span>}
        </div>

        {/* Colors */}
        {colors.length > 0 && (
          <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'12px' }}>
            <span style={{ fontSize:'12px', color:'#6b7280' }}>Colors:</span>
            <div style={{ display:'flex', gap:'4px' }}>
              {colors.slice(0,3).map((color,i) => (
                <div key={i} style={{ width:'16px', height:'16px', borderRadius:'50%', border:'1px solid #d1d5db', backgroundColor:getColorStyle(color) }} />
              ))}
              {colors.length > 3 && <span style={{ fontSize:'12px', color:'#6b7280' }}>+{colors.length-3}</span>}
            </div>
          </div>
        )}

        {/* Quick Size Selector */}
        {hoveredProduct === product.id && sizes.length > 0 && (
          <div style={{ position:'absolute', bottom:'16px', left:'16px', right:'16px', background:'rgba(255,255,255,0.9)', backdropFilter:'blur(10px)', borderRadius:'8px', padding:'8px' }}>
            <div style={{ fontSize:'12px', color:'#6b7280', marginBottom:'4px' }}>Quick Size:</div>
            <div style={{ display:'flex', gap:'4px' }}>
              {sizes.slice(0,4).map(size => (
                <button
                  key={size}
                  style={{ padding:'4px 8px', fontSize:'12px', background:'#e5e7eb', border:'none', borderRadius:'4px', cursor:'pointer', transition:'all 0.2s ease' }}
                  onMouseOver={e => { e.target.style.background='#f59e0b'; e.target.style.color='#000'; }}
                  onMouseOut={e => { e.target.style.background='#e5e7eb'; e.target.style.color='#374151'; }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Buy Button */}
        <div style={{ display:'flex', gap:'4px', animation:'fadeIn 0.3s ease' }}>
          <button
            style={{ padding:'6px 12px', backgroundColor:'#eb130bff', color:'white', border:'none', borderRadius:'4px', cursor:'pointer', fontWeight:'bold' }}
            onClick={() => {
              const phoneNumber = 'YOUR_PHONE_NUMBER';
              const message = encodeURIComponent('Hello, I want to buy this product.');
              const url = `https://wa.me/${phoneNumber}?text=${message}`;
              window.open(url,'_blank');
            }}
          >
            Buy
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
