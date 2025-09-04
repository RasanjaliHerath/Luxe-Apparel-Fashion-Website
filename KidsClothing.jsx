import React, { useState, useEffect, useRef } from 'react';
import ClothingHero from '../components/Clothing/Kids/ClothingHero';
import ClothingQuickNav from '../components/Clothing/Kids/ClothingQuickNav';
import ClothingFilters from '../components/Clothing/Kids/ClothingFilters';
import ClothingProductGrid from '../components/Clothing/Kids/ClothingProductGrid';

const KidsClothing = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedGender, setSelectedGender] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [products, setProducts] = useState([]);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [allCategories, setAllCategories] = useState([]);

  const productsPerPage = 8;
  const observerRef = useRef(null);

  // Fetch categories from backend
  const fetchCategories = async () => {
    try {
      const res = await fetch('http://localhost/fa_web/kidsclothing.php?mode=categories');
      const data = await res.json();
      if (Array.isArray(data)) setAllCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      let url = `http://localhost/fa_web/kidsclothing.php?mode=products`;
      if (searchQuery) url += `&search=${encodeURIComponent(searchQuery)}`;
      if (sortBy) url += `&sort=${sortBy}`;
      const res = await fetch(url);
      const data = await res.json();

      if (!Array.isArray(data)) return;

      // Filter by selected gender/category
      let filteredByGender = data;
      if (selectedGender !== 'all') {
        filteredByGender = data.filter(
          p => p.category.toLowerCase() === selectedGender.toLowerCase()
        );
      }

      // Filter by price
      const filteredByPrice = filteredByGender.filter(
        p => p.price >= priceRange[0] && p.price <= priceRange[1]
      );

      setProducts(filteredByPrice);
      setCurrentPage(1);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  // Refetch products on filter/sort changes
  useEffect(() => {
    fetchProducts();
  }, [selectedGender, sortBy, searchQuery, priceRange]);

  // Pagination
  const totalPages = Math.ceil(products.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const paginatedProducts = products.slice(startIndex, startIndex + productsPerPage);

  // Intersection Observer for animations
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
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

  const clearAllFilters = () => {
    setSelectedGender('all');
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
          selectedCategory={selectedGender}
          setSelectedCategory={setSelectedGender}
          categories={allCategories} // ✅ show all categories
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
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
        productsPerPage={productsPerPage}
      />
    </div>
  );
};

export default KidsClothing;
