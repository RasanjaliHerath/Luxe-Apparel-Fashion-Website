import React from 'react';
import {CasualwearProducts,NightwearProducts,LingerieProducts,FormalwearProducts,SwimBeachwearProducts } from './AllProducts';
import { categories } from './Categories';

export const clothingProducts = [
  ...CasualwearProducts,
  ...NightwearProducts,
  ...LingerieProducts,
  ...FormalwearProducts,
  ...SwimBeachwearProducts
];

export { categories };

export const brands = [
  'ZARA',
  'H&M',
  'UNIQLO',
  'HUGO BOSS',
  'LEVI\'S',
  'COS',
  'DESIGNER',
  'MASSIMO DUTTI',
  'VALENTINO',
  'GUCCI',
  'PRADA',
  'ARMANI',
  'RALPH LAUREN',
  'TOMMY HILFIGER',
  'CALVIN KLEIN',
  'VERSACE',
  'LOUIS VUITTON',
  'BURBERRY',
  'BALENCIAGA',
  'NIKE',
  'ADIDAS',
  'PUMA',
  'REEBOK',
  'LACOSTE',
  'MANGO',
  'SUPERDRY',
  'GAP',
  'NEW BALANCE',
  'DKNY',
  'FENDI'
];

export const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '26', '27', '28', '29', '30', '31', '32', '34', '38', '40', '42', '44', '46', '48'];
export const colors = ['White', 'Black', 'Navy', 'Gray', 'Beige', 'Blue', 'Pink', 'Red', 'Gold', 'Silver', 'Light Blue', 'Cream', 'Emerald', 'Ruby', 'Sapphire'];
export const genders = [
  { value: 'all', label: 'All' },
  { value: 'casualwear', label: 'Casualwear' },
  { value: 'formalwear', label: 'Formalwear' },
 { value: 'nightwear', label: 'Nightwear' },
 { value: 'lingerie', label: 'Lingerie' },
  { value: 'swimbeachwear', label: 'Swim & Beachwear' },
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
  return products.filter(product => {
    const matchesCategory = filters.selectedCategory === 'all' || product.category === filters.selectedCategory;
    const matchesGender = filters.selectedGender === 'all' || product.gender === filters.selectedGender;
    const matchesBrand = filters.selectedBrand === 'all' || product.brand === filters.selectedBrand;
    const matchesSize = filters.selectedSize === 'all' || product.size.includes(filters.selectedSize);
    const matchesColor = filters.selectedColor === 'all' || product.color.some(color => 
      color.toLowerCase().includes(filters.selectedColor.toLowerCase())
    );
    const matchesSearch = product.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
                        product.tags.some(tag => tag.toLowerCase().includes(filters.searchQuery.toLowerCase()));
    const matchesPrice = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1];

    return matchesCategory && matchesGender && matchesBrand && matchesSize && 
          matchesColor && matchesSearch && matchesPrice;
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
