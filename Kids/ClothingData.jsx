// ClothingData.js

// ✅ Map gender values to backend table names
export const categoryMap = {
  all: "all",
  "baby-girls": "babygirlapparel",
  "babyboy": "babyboyapparel",
  "girls": "girlsapparel",
  "boys": "boysapperal",   // spelling matches your DB
  "unisex": "babyunisexapparel"
};

export const categories = [
  { id: "all", name: "All" },
  { id: "baby-girls", name: "Baby Girl Apparel" },
  { id: "babyboy", name: "Baby Boy Apparel" },
  { id: "girls", name: "Girls Apparel" },
  { id: "boys", name: "Boys Apparel" },
  { id: "unisex", name: "Unisex Apparel" },
];

export const clothingProducts = [
  { id: 1, name: "Baby Girl Dress", sub_category: "babygirlapparel", brand: "CARTER'S" },
  { id: 2, name: "Boys T-shirt", sub_category: "boysapparel", brand: "H&M" },
  { id: 3, name: "Girls Skirt", sub_category: "girlsapparel", brand: "ZARA" },
  { id: 4, name: "Unisex Hoodie", sub_category: "babyunisexapparel", brand: "UNIQLO" },
];


export const brands = [
  "ZARA", "H&M", "UNIQLO", "HUGO BOSS", "LEVI'S", "COS", "DESIGNER",
  "MASSIMO DUTTI", "VALENTINO", "CARTER'S", "NEXT", "GAP", "SPEEDO",
  "MARKS & SPENCER", "MOTHERCARE", "PRIMARK", "HANES", "THE NORTH FACE",
  "MANGO", "OLD NAVY"
];

export const sizes = [
  "XS", "S", "M", "L", "XL", "XXL",
  "26", "27", "28", "29", "30", "31", "32",
  "34", "38", "40", "42", "44", "46", "48"
];

export const colors = [
  "White", "Black", "Navy", "Gray", "Beige", "Blue", "Pink", "Red",
  "Gold", "Silver", "Light Blue", "Cream", "Emerald", "Ruby", "Sapphire"
];

export const genders = [
  { value: 'all', label: 'All' },
  { value: 'baby-girls', label: 'Baby Girl Apparel' },
  { value: 'babyboy', label: 'Baby Boy Apparel' },
  { value: 'girls', label: 'Girls Apparel' },
  { value: 'boys', label: 'Boys Apparel' },
  { value: 'unisex', label: 'Unisex Apparel' },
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
   const matchesCategory = 
  filters.selectedCategory === 'all' || 
  product.sub_category === filters.selectedCategory;

    const matchesGender = filters.selectedGender === 'all' || product.gender === filters.selectedGender;
const matchesBrand = filters.selectedBrand === 'all' || product.brand.toLowerCase() === filters.selectedBrand.toLowerCase();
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
