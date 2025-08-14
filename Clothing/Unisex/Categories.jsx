
// Categories.jsx
import { TopsProducts, BottomsProducts} from './AllProducts';
export const clothingProducts = [
  ...TopsProducts,
  
  ...BottomsProducts,
];


export const categories = [
  { value: 'all', label: 'All Categories', count: clothingProducts.length },

{ value: 't-shirts', label: 'T-Shirts', count: clothingProducts.filter(p => p.category === 't-shirts').length },
{ value: 'hoodies', label: 'Hoodies', count: clothingProducts.filter(p => p.category === 'hoodies').length },
{ value: 'joggers', label: 'Joggers', count: clothingProducts.filter(p => p.category === 'joggers').length },
{ value: 'shorts', label: 'Shorts', count: clothingProducts.filter(p => p.category === 'shorts').length },
  


];
