
// Categories.jsx
import { NightwearProducts,  } from '../AllProducts';
export const clothingProducts = [
  ...NightwearProducts,
];


export const categories = [
  { value: 'all', label: 'All Categories', count: clothingProducts.length },

{ value: 'night shirts', label: 'Night Shirts', count: clothingProducts.filter(p => p.category === 'night shirts').length },
{ value: 'nightgowns & chemises', label: 'Nightgowns & Chemises', count: clothingProducts.filter(p => p.category === 'nightgowns & chemises').length },
{ value: 'robes', label: 'Robes', count: clothingProducts.filter(p => p.category === 'robes').length },
{ value: 'pyjama sets', label: 'Pyjama Sets', count: clothingProducts.filter(p => p.category === 'pyjama sets').length },
{ value: 'pyjama tops', label: 'Pyjama Tops', count: clothingProducts.filter(p => p.category === 'pyjama tops').length },
{ value: 'pyjama bottoms', label: 'Pyjama Bottoms', count: clothingProducts.filter(p => p.category === 'pyjama bottoms').length },





];
