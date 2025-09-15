import React, { useState, useEffect, useRef } from 'react';
import ClothingHero from '../components/Clothing/Women/ClothingHero';
import ClothingQuickNav from '../components/Clothing/Women/ClothingQuickNav';
import ClothingFilters from '../components/Clothing/Women/ClothingFilters';
import ClothingProductGrid from '../components/Clothing/Women/ClothingProductGrid';

const WomenClothing = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [products, setProducts] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [likedProducts, setLikedProducts] = useState(new Set());
  const [cartItems, setCartItems] = useState(new Set());

  const observerRef = useRef(null);
  const productsPerPage = 12;

  // -----------------------------
  // FETCH CATEGORIES
  // -----------------------------
  const fetchCategories = async () => {
    try {
      const res = await fetch('http://localhost/fa_web/womenclothing.php?mode=categories');
      const data = await res.json();
      if (Array.isArray(data)) setAllCategories(data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  // -----------------------------
  // FETCH PRODUCTS
  // -----------------------------
  const fetchProducts = async () => {
    try {
      let url = `http://localhost/fa_web/womenclothing.php?mode=products`;
      if (searchQuery) url += `&search=${encodeURIComponent(searchQuery)}`;
      if (sortBy) url += `&sort=${sortBy}`;
      if (selectedCategory !== 'all') url += `&sub_category=${encodeURIComponent(selectedCategory)}`; // ✅ fixed exact match

      const res = await fetch(url);
      const data = await res.json();
      if (!Array.isArray(data)) return;

      // Client-side price filter
      const filteredByPrice = data.filter((p) => {
        const price = Number(p.price ?? 0);
        return price >= priceRange[0] && price <= priceRange[1];
      });

      setProducts(filteredByPrice);
      setCurrentPage(1);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  // -----------------------------
  // INITIAL FETCH
  // -----------------------------
  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  // -----------------------------
  // REFETCH PRODUCTS ON FILTER CHANGE
  // -----------------------------
  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, sortBy, searchQuery, priceRange]);

  // -----------------------------
  // PAGINATION
  // -----------------------------
  const totalPages = Math.ceil(products.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const paginatedProducts = products.slice(startIndex, startIndex + productsPerPage);

  // -----------------------------
  // INTERSECTION OBSERVER
  // -----------------------------
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-section]').forEach((section) => {
      observerRef.current?.observe(section);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  // -----------------------------
  // LIKE & CART HANDLERS
  // -----------------------------
  const toggleLike = (productId) => {
    setLikedProducts((prev) => {
      const newSet = new Set(prev);
      newSet.has(productId) ? newSet.delete(productId) : newSet.add(productId);
      return newSet;
    });
  };

  const addToCart = (productId) => {
    setCartItems((prev) => new Set(prev).add(productId));
  };

  // -----------------------------
  // CLEAR ALL FILTERS
  // -----------------------------
  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setPriceRange([0, 10000]);
    setSortBy('featured');
  };

  return (
    <div>
      <div style={{ minHeight: '100vh' }}>
        <ClothingHero visibleSections={visibleSections} />

        <ClothingQuickNav
          visibleSections={visibleSections}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={allCategories} // dynamic categories
        />

        <ClothingFilters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          sortBy={sortBy}
          setSortBy={setSortBy}
          viewMode={viewMode}
          setViewMode={setViewMode}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          filteredProducts={products}
          clearAllFilters={clearAllFilters}
        />
      </div>

      <ClothingProductGrid
        paginatedProducts={paginatedProducts}
        viewMode={viewMode}
        visibleSections={visibleSections}
        hoveredProduct={hoveredProduct}
        setHoveredProduct={setHoveredProduct}
        likedProducts={likedProducts}
        cartItems={cartItems}
        toggleLike={toggleLike}
        addToCart={addToCart}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
        productsPerPage={productsPerPage}
      />
    </div>
  );
};

export default WomenClothing;
