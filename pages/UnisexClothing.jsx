import React, { useState, useEffect, useRef } from 'react';
import ClothingHero from '../components/Clothing/Unisex/ClothingHero';//components/Clothing/Kids/KidsHero
import ClothingQuickNav from '../components/Clothing/Unisex/ClothingQuickNav';//components/Clothing/Kids/ClothingQuickNav
import ClothingFilters from '../components/Clothing/Unisex/ClothingFilters';//components/Clothing/Kids/ClothingFilters
import ClothingProductGrid from '../components/Clothing/Unisex/ClothingProductGrid';//components/Clothing/Kids/ClothingProductGrid
import { clothingProducts, getFilteredProducts, getSortedProducts } from '../components/Clothing/Unisex/ClothingData';//components/Clothing/Kids/ClothingData

const Clothing = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGender, setSelectedGender] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [showFilters, setShowFilters] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [likedProducts, setLikedProducts] = useState(new Set());
  const [cartItems, setCartItems] = useState(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [scrollY, setScrollY] = useState(0);
  
  const observerRef = useRef(null);
  const productsPerPage = 12;

  // Filter products
  const filters = {
    selectedCategory,
    selectedGender,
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

  // Scroll effects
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
    setPriceRange([0, 50000]);
  };

console.log("Paginated Products:", paginatedProducts);


  return (
<div>
    <div style={{ minHeight: '100vh' }}>
      <ClothingHero
        visibleSections={visibleSections}
        scrollY={scrollY}
      />

      <ClothingQuickNav
        visibleSections={visibleSections}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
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
        selectedGender={selectedGender}
        setSelectedGender={setSelectedGender}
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

      
    </div>
    <ClothingProductGrid
        paginatedProducts={paginatedProducts}
        sortedProducts={sortedProducts}
        selectedCategory={selectedCategory}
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

export default Clothing;
