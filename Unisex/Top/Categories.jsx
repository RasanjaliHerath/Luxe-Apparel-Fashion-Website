
// Categories.jsx
import { TopsProducts} from '../AllProducts';
export const clothingProducts = [
  ...TopsProducts,
  
];


export const categories = [
  { value: 'all', label: 'All Categories', count: clothingProducts.length },

{ value: 't-shirts', label: 'T-Shirts', count: clothingProducts.filter(p => p.category === 't-shirts').length },
{ value: 'hoodies', label: 'Hoodies', count: clothingProducts.filter(p => p.category === 'hoodies').length },

];
