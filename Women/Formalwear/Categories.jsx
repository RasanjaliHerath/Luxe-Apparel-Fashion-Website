
// Categories.jsx
import {  FormalwearProducts, } from '../AllProducts';
export const clothingProducts = [
 ...FormalwearProducts,
];


export const categories = [
  { value: 'all', label: 'All Categories', count: clothingProducts.length },


{ value: 'dresses', label: 'Dresses(Formalwear)', count: clothingProducts.filter(p => p.category === 'dresses').length },
{ value: 'shirts & tops', label: 'Shirts & Tops', count: clothingProducts.filter(p => p.category === 'shirts & tops').length },
{ value: 'pants & trousers', label: 'Pants & Trousers', count: clothingProducts.filter(p => p.category === 'pants & trousers').length },
{ value: 'skirts', label: 'Skirts', count: clothingProducts.filter(p => p.category === 'skirts').length },
{ value: 'blazers & coats', label: 'Blazers & Coats', count: clothingProducts.filter(p => p.category === 'blazers & coats').length },


];
