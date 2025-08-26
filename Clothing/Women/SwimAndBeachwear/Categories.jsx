
// Categories.jsx
import {   SwimBeachwearProducts } from '../AllProducts';
export const clothingProducts = [
  
  ...SwimBeachwearProducts,
];


export const categories = [
  { value: 'all', label: 'All Categories', count: clothingProducts.length },


{ value: 'swim tops', label: 'Swim Tops', count: clothingProducts.filter(p => p.category === 'swim tops').length },
{ value: 'swim bottoms', label: 'Swim Bottoms', count: clothingProducts.filter(p => p.category === 'swim bottoms').length },
{ value: 'winterwear', label: 'Winterwear', count: clothingProducts.filter(p => p.category === 'winterwear').length },
{ value: 'cardigans', label: 'Cardigans', count: clothingProducts.filter(p => p.category === 'cardigans').length },




];
