import React, { useState, useEffect, useRef } from 'react';
import ClothingHero from '../components/Clothing/Unisex/ClothingHero';
import ClothingQuickNav from '../components/Clothing/Unisex/ClothingQuickNav';
import ClothingFilters from '../components/Clothing/Unisex/ClothingFilters';
import ClothingProductGrid from '../components/Clothing/Unisex/ClothingProductGrid';
import { categoryMap } from '../components/Clothing/Unisex/ClothingData';

const UnisexClothing = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('all'); // all, tops, bottoms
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

  // -----------------------------
  // FETCH CATEGORIES
  // -----------------------------
  const fetchCategories = async () => {
    try {
      const res = await fetch('http://localhost/fa_web/unisex.php?mode=categories');
      const data = await res.json();
      if (Array.isArray(data)) setAllCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  // -----------------------------
  // FETCH PRODUCTS
  // -----------------------------
  const fetchProducts = async () => {
    try {
      const mappedSubCategory = categoryMap[selectedCategory] ?? null;
      let url = `http://localhost/fa_web/unisex.php?mode=products`;
      if (searchQuery) url += `&search=${encodeURIComponent(searchQuery)}`;
      if (sortBy) url += `&sort=${sortBy}`;
      if (mappedSubCategory) url += `&sub_category=${mappedSubCategory}`; // ✅ send correct sub_category

      const res = await fetch(url);
      const data = await res.json();
      if (!Array.isArray(data)) return;

      // Price filter
      const filteredByPrice = data.filter(p => {
        const price = Number(p.price ?? 0);
        return price >= priceRange[0] && price <= priceRange[1];
      });

      setProducts(filteredByPrice);
      setCurrentPage(1);
    } catch (error) {
      console.error('Error fetching products:', error);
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
          categories={allCategories} // all main categories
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
          selectedGender={selectedCategory} // maps to category
          setSelectedGender={setSelectedCategory} // update category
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

export default UnisexClothing;
