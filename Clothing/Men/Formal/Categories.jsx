
// Categories.jsx
import {  FormalwearProducts} from '../AllProducts';
export const clothingProducts = [
  ...FormalwearProducts,
];


export const categories = [
 { value: 'all', label: 'All Categories', count: clothingProducts.length },


{ value: 'pants-trousers', label: 'Pants & Trousers(Formalwear)', count: clothingProducts.filter(p => p.category === 'pants-trousers').length },
{ value: 'blazers', label: 'Blazers(Formalwear)', count: clothingProducts.filter(p => p.category === 'blazers').length },
{ value: 'shirts-f', label: 'Shirts(Formalwear)', count: clothingProducts.filter(p => p.category === 'shirts-f').length },


];
