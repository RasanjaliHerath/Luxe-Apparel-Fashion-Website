import React from 'react';
import { 
  CasualwearProducts, 
  NightwearProducts, 
  LingerieProducts, 
  FormalwearProducts, 
  SwimBeachwearProducts 
} from './AllProducts';
import { categories } from './Categories';

export const clothingProducts = [
  ...CasualwearProducts,
  ...NightwearProducts,
  ...LingerieProducts,
  ...FormalwearProducts,
  ...SwimBeachwearProducts
];

export const genders = [
  { value: 'all', label: 'All' },
  { value: 'casualwear', label: 'Casualwear' },
  { value: 'formalwear', label: 'Formalwear' },
  { value: 'nightwear', label: 'Nightwear' },
  { value: 'lingerie', label: 'Lingerie' },
  { value: 'swim_beachwear', label: 'Swim & Beachwear' }, // ✅ match DB
];

export const categoryMap = {
  all: null,
  casualwear: "Casualwear",
  formalwear: "Formalwear",
  nightwear: "Nightwear",
  lingerie: "Lingerie",
  "swim_beachwear": "Swim & Beachwear", // ✅ match DB
};


export { categories };

export const brands = [
  'ZARA','H&M','UNIQLO','HUGO BOSS','LEVI\'S','COS','DESIGNER','MASSIMO DUTTI','VALENTINO','GUCCI',
  'PRADA','ARMANI','RALPH LAUREN','TOMMY HILFIGER','CALVIN KLEIN','VERSACE','LOUIS VUITTON','BURBERRY',
  'BALENCIAGA','NIKE','ADIDAS','PUMA','REEBOK','LACOSTE','MANGO','SUPERDRY','GAP','NEW BALANCE','DKNY','FENDI'
];

export const sizes = ['XS','S','M','L','XL','XXL','26','27','28','29','30','31','32','34','38','40','42','44','46','48'];
export const colors = ['White','Black','Navy','Gray','Beige','Blue','Pink','Red','Gold','Silver','Light Blue','Cream','Emerald','Ruby','Sapphire'];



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

    // Search query
   if (query) {
  const normalize = val => val?.toString().toLowerCase().replace(/\s+/g,'') || '';

  const matches = 
      (product.name && normalize(product.name).includes(query)) ||
      (product.category && normalize(product.category).includes(query)) ||
      (product.label && normalize(product.label).includes(query)) ||
      (product.brand && normalize(product.brand).includes(query)) ||
      (product.stock && normalize(product.stock).includes(query)) ||
      (product.is_trending && normalize(product.is_trending).startsWith(query)); // <-- partial match for trending

  if (!matches) return false;
}

    // Price
    if (product.price < priceRange[0] || product.price > priceRange[1]) return false;

    return true;
  });
};

export const getSortedProducts = (products, sortBy) => {
  return [...products].sort((a,b) => {
    switch(sortBy){
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'newest': return b.isNew ? 1 : -1;
      case 'popular': return b.reviews - a.reviews;
      default: return 0;
    }
  });
};
