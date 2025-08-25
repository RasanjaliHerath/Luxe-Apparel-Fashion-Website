
// Categories.jsx
import {  BottomsProducts} from '../AllProducts';
export const clothingProducts = [

  ...BottomsProducts,
];


export const categories = [
  { value: 'all', label: 'All Categories', count: clothingProducts.length },


{ value: 'joggers', label: 'Joggers', count: clothingProducts.filter(p => p.category === 'joggers').length },
{ value: 'shorts', label: 'Shorts', count: clothingProducts.filter(p => p.category === 'shorts').length },
];
