import React from 'react';
import {BoysApparel } from '../AllProducts';
import { categories } from './Categories';

export const clothingProducts = [
  ...BoysApparel,
];

export { categories };

export const brands = ['ZARA', 'H&M', 'UNIQLO', 'HUGO BOSS', 'LEVI\'S', 'COS', 'DESIGNER', 'MASSIMO DUTTI', 'VALENTINO', 'CARTER\'S', 'NEXT', 'GAP', 'SPEEDO', 'MARKS & SPENCER', 'MOTHERCARE', 'PRIMARK', 'HANES', 'THE NORTH FACE', 'MANGO', 'OLD NAVY'];

export const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '26', '27', '28', '29', '30', '31', '32', '34', '38', '40', '42', '44', '46', '48'];
export const colors = ['White', 'Black', 'Navy', 'Gray', 'Beige', 'Blue', 'Pink', 'Red', 'Gold', 'Silver', 'Light Blue', 'Cream', 'Emerald', 'Ruby', 'Sapphire'];


export const getColorStyle = (color) => {
  const colorMap = {
    'white': '#f8f9fa',
    'black': '#1a1a1a',
    'navy': '#1a2238',
    'gray': '#6b7280',
    'beige': '#d2b48c',
    'blue': '#3b82f6',
    'pink': '#ec4899',
    'red': '#ef4444',
    'gold': '#f59e0b',
    'silver': '#9ca3af',
    'light blue': '#93c5fd',
    'cream': '#fef3c7',
    'emerald': '#10b981',
    'ruby': '#dc2626',
    'sapphire': '#2563eb',
    'light wash': '#bfdbfe',
    'dark wash': '#1e3a8a',
    'charcoal': '#374151'
  };
  return colorMap[color.toLowerCase()] || '#d1d5db';
};

export const getFilteredProducts = (products, filters) => {
  const query = filters.searchQuery?.toLowerCase() || '';

  return products
    .filter((product) => {
      const name = product.name?.toLowerCase() || '';
      const category = product.category?.toLowerCase() || '';
      const label = product.label?.toLowerCase() || '';

      const matchesCategory =
        filters.selectedCategory === 'all' ||
        (product.category &&
          product.category.toLowerCase() === filters.selectedCategory.toLowerCase());

      const matchesBrand =
        filters.selectedBrand === 'all' ||
        (product.brand &&
          product.brand.toLowerCase() === filters.selectedBrand.toLowerCase());

      const matchesSize =
        filters.selectedSize === 'all' ||
        (Array.isArray(product.size) &&
          product.size.some(
            (s) => s.toLowerCase() === filters.selectedSize.toLowerCase()
          ));

      const matchesColor =
        filters.selectedColor === 'all' ||
        (Array.isArray(product.color) &&
          product.color.some(
            (c) => c.toLowerCase() === filters.selectedColor.toLowerCase()
          ));

      const matchesPrice =
        product.price >= filters.priceRange[0] &&
        product.price <= filters.priceRange[1];

      // ✅ keep all products, but mark if they "match search"
      const matchesSearch =
        !query ||
        name.includes(query) ||
        category.includes(query) ||
        label.includes(query);

      // include everything, but later we’ll sort so matches come first
      return matchesCategory && matchesBrand && matchesSize && matchesColor && matchesPrice;
    })
    .sort((a, b) => {
      const aName = a.name?.toLowerCase() || '';
      const aCategory = a.category?.toLowerCase() || '';
      const aLabel = a.label?.toLowerCase() || '';
      const aMatches =
        !query || aName.includes(query) || aCategory.includes(query) || aLabel.includes(query);

      const bName = b.name?.toLowerCase() || '';
      const bCategory = b.category?.toLowerCase() || '';
      const bLabel = b.label?.toLowerCase() || '';
      const bMatches =
        !query || bName.includes(query) || bCategory.includes(query) || bLabel.includes(query);

      // ✅ put matches first
      if (aMatches && !bMatches) return -1;
      if (!aMatches && bMatches) return 1;
      return 0;
    });
};




export const getSortedProducts = (products, sortBy) => {
  return [...products].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.isNew ? 1 : -1;
      case 'popular':
        return b.reviews - a.reviews;
      default:
        return 0;
    }
  });
};
