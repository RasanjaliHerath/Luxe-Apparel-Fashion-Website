import { useEffect, useRef, useState } from 'react';
import { CasualwearProducts } from '../CasualwearProducts.jsx';
import { clothingProducts, getFilteredProducts, getSortedProducts } from './ClothingData.jsx';
import ClothingFilters from './ClothingFilters.jsx';
import ClothingQuickNav from './ClothingQuickNav.jsx';
import ProductCard from '../ProductCard.jsx';
import ProductListItem from '../ProductListItem.jsx';

const MenCasualProducts = CasualwearProducts;

const MenCasualPage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [showFilters, setShowFilters] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [likedProducts, setLikedProducts] = useState(new Set());
  const [cartItems, setCartItems] = useState(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [scrollY, setScrollY] = useState(0);

  const observerRef = useRef(null);
  const productSectionRef = useRef(null);
  const productsPerPage = 6;

  // Filters
  const filters = {
    selectedCategory,
    selectedBrand,
    selectedSize,
    selectedColor,
    searchQuery,
    priceRange
  };

  const filteredProducts = getFilteredProducts(clothingProducts, filters);
  const sortedProducts = getSortedProducts(filteredProducts, sortBy);

  // Pagination
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + productsPerPage);

  // Scroll to products
  const scrollToProducts = () => {
    if (productSectionRef.current) {
      productSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-section]').forEach(section => {
      observerRef.current?.observe(section);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const toggleLike = (productId) => {
    setLikedProducts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  };

  const addToCart = (productId) => {
    setCartItems(prev => new Set(prev).add(productId));
  };

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedGender('all');
    setSelectedBrand('all');
    setSelectedSize('all');
    setSelectedColor('all');
    setSearchQuery('');
    setPriceRange([0, 5000]);
  };

  return (
    <div>
      <ClothingQuickNav
        visibleSections={visibleSections}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <div style={{ minHeight: '100vh', background: '#0f172a', padding: '48px 0', color: '#f9fafb' }}>
        <ClothingFilters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          sortBy={sortBy}
          setSortBy={setSortBy}
          viewMode={viewMode}
          setViewMode={setViewMode}
          selectedBrand={selectedBrand}
          setSelectedBrand={setSelectedBrand}
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          filteredProducts={filteredProducts}
          clearAllFilters={clearAllFilters}
        />

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#facc15' }}>
              Men Casual ({filteredProducts.length} items)
            </h1>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: viewMode === 'grid' ? '2px solid #f59e0b' : '2px solid #374151',
                  background: viewMode === 'grid' ? '#f59e0b' : '#1f2937',
                  color: viewMode === 'grid' ? '#000' : '#f9fafb',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: viewMode === 'list' ? '2px solid #f59e0b' : '2px solid #374151',
                  background: viewMode === 'list' ? '#f59e0b' : '#1f2937',
                  color: viewMode === 'list' ? '#000' : '#f9fafb',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                List
              </button>
            </div>
          </div>

          {viewMode === 'grid' ? (
            <div ref={productSectionRef}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
                {paginatedProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>
              {/* Pagination */}
              {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '32px', gap: '8px' }}>
                  <button
                    onClick={() => { setCurrentPage(prev => { const next = Math.max(prev - 1, 1); setTimeout(scrollToProducts, 0); return next; }); }}
                    disabled={currentPage === 1}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '6px',
                      border: '1px solid #374151',
                      background: currentPage === 1 ? '#1f2937' : '#111827',
                      color: '#f9fafb',
                      cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                      fontWeight: 600
                    }}
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => { setCurrentPage(page); setTimeout(scrollToProducts, 0); }}
                      style={{
                        padding: '8px 12px',
                        borderRadius: '6px',
                        border: page === currentPage ? '2px solid #f59e0b' : '1px solid #374151',
                        background: page === currentPage ? '#f59e0b' : '#1f2937',
                        color: page === currentPage ? '#000' : '#f9fafb',
                        fontWeight: 600,
                        cursor: 'pointer',
                        margin: '0 2px',
                      }}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => { setCurrentPage(prev => { const next = Math.min(prev + 1, totalPages); setTimeout(scrollToProducts, 0); return next; }); }}
                    disabled={currentPage === totalPages}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '6px',
                      border: '1px solid #374151',
                      background: currentPage === totalPages ? '#1f2937' : '#111827',
                      color: '#f9fafb',
                      cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                      fontWeight: 600
                    }}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div ref={productSectionRef}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {paginatedProducts.map((product, idx) => (
                  <ProductListItem key={product.id} product={product} />
                ))}
              </div>
              {/* Pagination */}
              {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '32px', gap: '8px' }}>
                  <button
                    onClick={() => { setCurrentPage(prev => { const next = Math.max(prev - 1, 1); setTimeout(scrollToProducts, 0); return next; }); }}
                    disabled={currentPage === 1}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '6px',
                      border: '1px solid #374151',
                      background: currentPage === 1 ? '#1f2937' : '#111827',
                      color: '#f9fafb',
                      cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                      fontWeight: 600
                    }}
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => { setCurrentPage(page); setTimeout(scrollToProducts, 0); }}
                      style={{
                        padding: '8px 12px',
                        borderRadius: '6px',
                        border: page === currentPage ? '2px solid #f59e0b' : '1px solid #374151',
                        background: page === currentPage ? '#f59e0b' : '#1f2937',
                        color: page === currentPage ? '#000' : '#f9fafb',
                        fontWeight: 600,
                        cursor: 'pointer',
                        margin: '0 2px',
                      }}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => { setCurrentPage(prev => { const next = Math.min(prev + 1, totalPages); setTimeout(scrollToProducts, 0); return next; }); }}
                    disabled={currentPage === totalPages}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '6px',
                      border: '1px solid #374151',
                      background: currentPage === totalPages ? '#1f2937' : '#111827',
                      color: '#f9fafb',
                      cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                      fontWeight: 600
                    }}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenCasualPage;
