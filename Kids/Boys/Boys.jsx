import { useEffect, useRef, useState } from 'react';
import { getFilteredProducts, getSortedProducts } from './ClothingData.jsx';
import ClothingFilters from './ClothingFilters.jsx';
import ClothingQuickNav from './ClothingQuickNav.jsx';
import ProductCard from '../ProductCard.jsx';
import ProductListItem from './ProductListItem.jsx';

const API_URL = "http://localhost/fa_web/boysapperal.php"; // backend URL

const BoysPage = () => {
  const [products, setProducts] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState([0, 3000]);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const productSectionRef = useRef(null);
  const productsPerPage = 6;

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Filter and sort safely
  const filters = { selectedCategory, selectedBrand, selectedSize, selectedColor, searchQuery, priceRange };
  let filteredProducts = getFilteredProducts(products, filters);

  // Ensure 'all' category shows all products
  if (selectedCategory === 'all') {
    filteredProducts = products;
  }

  const sortedProducts = getSortedProducts(filteredProducts, sortBy);

  // Pagination
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + productsPerPage);

  const scrollToProducts = () => {
    if (productSectionRef.current) {
      productSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSelectedSize('all');
    setSelectedColor('all');
    setSearchQuery('');
    setPriceRange([0, 5000]);
  };

  return (
    <div>
      <ClothingQuickNav
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        visibleSections={new Set()}
        products={products} // send products for quick nav
      />

      <div style={{ minHeight: '100vh', background: '#f9fafb', padding: '48px 0' }}>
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
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1f2937' }}>
              Boys ({filteredProducts.length} items)
            </h1>

            {/* <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => setViewMode('grid')} style={{ padding: '8px 16px', borderRadius: '8px', border: viewMode === 'grid' ? '2px solid #f59e0b' : '2px solid #e5e7eb', background: viewMode === 'grid' ? '#f59e0b' : 'white', color: viewMode === 'grid' ? '#000' : '#374151', fontWeight: 600, cursor: 'pointer' }}>Grid</button>
              <button onClick={() => setViewMode('list')} style={{ padding: '8px 16px', borderRadius: '8px', border: viewMode === 'list' ? '2px solid #f59e0b' : '2px solid #e5e7eb', background: viewMode === 'list' ? '#f59e0b' : 'white', color: viewMode === 'list' ? '#000' : '#374151', fontWeight: 600, cursor: 'pointer' }}>List</button>
            </div> */}
          </div>

          {viewMode === 'grid' ? (
            <div ref={productSectionRef}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
                {paginatedProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>
              {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '32px', gap: '8px' }}>
                  <button onClick={() => { setCurrentPage(prev => Math.max(prev - 1, 1)); setTimeout(scrollToProducts, 0); }} disabled={currentPage === 1} style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #e5e7eb', background: currentPage === 1 ? '#f3f4f6' : 'white', color: '#374151', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', fontWeight: 600 }}>Previous</button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button key={page} onClick={() => { setCurrentPage(page); setTimeout(scrollToProducts, 0); }} style={{ padding: '8px 12px', borderRadius: '6px', border: page === currentPage ? '2px solid #f59e0b' : '1px solid #e5e7eb', background: page === currentPage ? '#f59e0b' : 'white', color: page === currentPage ? '#000' : '#374151', fontWeight: 600, cursor: 'pointer', margin: '0 2px' }}>{page}</button>
                  ))}
                  <button onClick={() => { setCurrentPage(prev => Math.min(prev + 1, totalPages)); setTimeout(scrollToProducts, 0); }} disabled={currentPage === totalPages} style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #e5e7eb', background: currentPage === totalPages ? '#f3f4f6' : 'white', color: '#374151', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', fontWeight: 600 }}>Next</button>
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
              {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '32px', gap: '8px' }}>
                  <button onClick={() => { setCurrentPage(prev => Math.max(prev - 1, 1)); setTimeout(scrollToProducts, 0); }} disabled={currentPage === 1} style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #e5e7eb', background: currentPage === 1 ? '#f3f4f6' : 'white', color: '#374151', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', fontWeight: 600 }}>Previous</button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button key={page} onClick={() => { setCurrentPage(page); setTimeout(scrollToProducts, 0); }} style={{ padding: '8px 12px', borderRadius: '6px', border: page === currentPage ? '2px solid #f59e0b' : '1px solid #e5e7eb', background: page === currentPage ? '#f59e0b' : 'white', color: page === currentPage ? '#000' : '#374151', fontWeight: 600, cursor: 'pointer', margin: '0 2px' }}>{page}</button>
                  ))}
                  <button onClick={() => { setCurrentPage(prev => Math.min(prev + 1, totalPages)); setTimeout(scrollToProducts, 0); }} disabled={currentPage === totalPages} style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #e5e7eb', background: currentPage === totalPages ? '#f3f4f6' : 'white', color: '#374151', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', fontWeight: 600 }}>Next</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BoysPage;
