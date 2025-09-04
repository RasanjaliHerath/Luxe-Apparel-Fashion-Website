// ✅ Map gender values to backend table names
export const categoryMap = {
  all: "all",
  "baby-girls": "babygirlapparel",
  babyboy: "babyboyapparel",
  girls: "girlsapparel",
  boys: "boysapperal",   // careful spelling matches your DB
  unisex: "babyunisexapparel"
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
  { id: 1, name: "Baby Girl Dress", category: "baby-girls", brand: "CARTER'S" },
  { id: 2, name: "Boys T-shirt", category: "boys", brand: "H&M" },
  { id: 3, name: "Girls Skirt", category: "girls", brand: "ZARA" },
  { id: 4, name: "Unisex Hoodie", category: "unisex", brand: "UNIQLO" },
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
