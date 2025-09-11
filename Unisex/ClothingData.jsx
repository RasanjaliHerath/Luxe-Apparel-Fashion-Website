import React from 'react';
import {TopsProducts,BottomsProducts } from './AllProducts';
import { categories } from './Categories';

export const clothingProducts = [
  ...TopsProducts,

  ...BottomsProducts,
];

export const categoryMap = {
  all: "all",
  Tops: "unisextops",
  Bottoms: "unisexbottoms",
};
export { categories };
export const brands = ['ZARA', 'H&M', 'UNIQLO', 'HUGO BOSS', 'LEVI\'S', 'COS', 'DESIGNER', 'MASSIMO DUTTI', 'VALENTINO', 'GUCCI', 'PRADA', 'DOLCE & GABBANA', 'FENDI', 'VERSACE', 'BURBERRY', 'CHANEL', 'DIOR', 'LOUIS VUITTON', 'SAINT LAURENT', 'BALENCIAGA', 'OFF-WHITE','ADIDAS', 'NIKE', 'PUMA', 'REEBOK', 'UNDER ARMOUR', 'NEW BALANCE', 'ASICS', 'CONVERSE', 'VANS', 'FILA', 'CROCS', 'TIMBERLAND', 'UGG'];
export const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '26', '27', '28', '29', '30', '31', '32', '34', '38', '40', '42', '44', '46', '48'];
export const colors = ['White', 'Black', 'Navy', 'Gray', 'Beige', 'Blue', 'Pink', 'Red', 'Gold', 'Silver', 'Light Blue', 'Cream', 'Emerald', 'Ruby', 'Sapphire'];
export const genders = [
  { value: 'all', label: 'All' },
  { value: 'Tops', label: 'Tops' },
  { value: 'Bottoms', label: 'Bottoms' },
];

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
  const {
    selectedCategory,
    selectedBrand,
    selectedSize,
    selectedColor,
    searchQuery,
    priceRange
  } = filters;

  const query = searchQuery?.trim().toLowerCase().replace(/\s+/g, '') || "";

  return products.filter(product => {
    // Category
    if (selectedCategory !== 'all' && product.sub_category?.toLowerCase() !== selectedCategory.toLowerCase()) return false;


    // Brand
    if (selectedBrand !== 'all' && product.brand?.toLowerCase() !== selectedBrand.toLowerCase()) return false;

    // Size
    if (selectedSize !== 'all' && !(product.sizes || []).includes(selectedSize)) return false;

    // Color
    if (selectedColor !== 'all') {
      if (Array.isArray(product.color)) {
        if (!product.color.some(c => c.toLowerCase() === selectedColor.toLowerCase())) return false;
      } else if (product.color?.toLowerCase() !== selectedColor.toLowerCase()) return false;
    }

    // Search
if (query) {
  const normalize = val => val?.toString().toLowerCase().replace(/\s+/g,'') || '';
  const q = query.toString().toLowerCase().replace(/\s+/g,'');

  const isTrendingBool = product.is_trending === 1 || product.is_trending === '1' || product.is_trending === true;
  const trendingText = isTrendingBool ? 'trending' : 'nottrending';

  const matches =
    normalize(product.name).includes(q) ||
    normalize(product.category).includes(q) ||
    normalize(product.label).includes(q) ||
    normalize(product.brand).includes(q) ||
    normalize(product.is_trending).includes(q) ||  // numeric search (0/1)
    normalize(trendingText).includes(q);           // text search ("trending")

  if (!matches) return false;
}





    // Price
    if (product.price < priceRange[0] || product.price > priceRange[1]) return false;

    return true;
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
