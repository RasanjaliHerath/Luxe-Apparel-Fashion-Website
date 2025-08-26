import ProductCard from './ProductCard';
import ProductListItem from './ProductListItem';

// paginatedProducts should be sliced in the parent component to only include the products for the current page (6 per page)
const ClothingProductGrid = ({
  paginatedProducts,
  viewMode,
  visibleSections,
  hoveredProduct,
  setHoveredProduct,
  likedProducts,
  cartItems,
  toggleLike,
  addToCart,
  currentPage,
  setCurrentPage,
  totalPages,
  productsPerPage = 6 // default to 6 per page
}) => {

  console.log('paginatedProducts:', paginatedProducts);
  console.log('viewMode:', viewMode);
  console.log('visibleSections:', visibleSections);
  console.log('currentPage:', currentPage, 'totalPages:', totalPages);

  return (
    <section style={{ padding: '48px 0' }} id="products">
      <style>{`
        /* Animations */
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-slideInLeft { animation: slideInLeft 0.8s ease-out forwards; }
        .animate-scaleIn { animation: scaleIn 0.6s ease-out forwards; }

        /* Buttons */
        .luxury-button {
          padding: 12px 24px;
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: #000;
          font-weight: 600;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .luxury-button:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(245, 158, 11, 0.3);
        }

        /* Product Card */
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

        /* Badges */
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

        /* Overlay */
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
          opacity: 0;
          transition: opacity 0.5s ease;
        }
        .product-card:hover .overlay {
          opacity: 1;
        }

        /* Icon Button */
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

        /* Pagination */
        .pagination-button {
          padding: 8px 16px;
          border: 2px solid #e5e7eb;
          background: white;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
        }
        .pagination-button:hover {
          border-color: #f59e0b;
          background: #f59e0b;
          color: #000;
        }
        .pagination-button.active {
          background: #f59e0b;
          border-color: #d97706;
          color: #000;
        }
        .pagination-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* 🌙 Dark Theme Styles */
        body.dark .product-card {
          background: #1f2937; /* slate-800 */
          color: #f9fafb; /* text white */
          box-shadow: 0 4px 12px rgba(255, 255, 255, 0.05);
        }
        body.dark .badge-brand {
          background: #374151; /* gray-700 */
          color: #e5e7eb; /* gray-200 */
        }
        body.dark .pagination-button {
          background: #111827; /* gray-900 */
          border-color: #374151;
          color: #f9fafb;
        }
        body.dark .pagination-button:hover {
          background: #f59e0b;
          color: #000;
        }
        body.dark .luxury-button {
          background: linear-gradient(135deg, #d97706, #b45309);
          color: #fff;
        }
      `}</style>

      {/* Products */}
      {viewMode === 'grid' ? (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '32px' 
        }}>
          {paginatedProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              visibleSections={visibleSections}
              hoveredProduct={hoveredProduct}
              setHoveredProduct={setHoveredProduct}
              likedProducts={likedProducts}
              addToCart={addToCart}
              toggleLike={toggleLike}
            />
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {paginatedProducts.map(product => (
            <ProductListItem
              key={product.id}
              product={product}
              visibleSections={visibleSections}
              hoveredProduct={hoveredProduct}
              setHoveredProduct={setHoveredProduct}
              likedProducts={likedProducts}
              addToCart={addToCart}
              toggleLike={toggleLike}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '48px' }}>
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="pagination-button"
          >
            Previous
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`pagination-button ${currentPage === page ? 'active' : ''}`}
            >
              {page}
            </button>
          ))}
          
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="pagination-button"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
};

export default ClothingProductGrid;
