
// Categories.jsx
import {  LingerieProducts, } from '../AllProducts';
export const clothingProducts = [
   ...LingerieProducts,
];


export const categories = [
  { value: 'all', label: 'All Categories', count: clothingProducts.length },


{ value: 'accessories', label: 'Accessories', count: clothingProducts.filter(p => p.category === 'accessories').length },
{ value: 'bras', label: 'Bras', count: clothingProducts.filter(p => p.category === 'bras').length },
{ value: 'briefs', label: 'Briefs', count: clothingProducts.filter(p => p.category === 'briefs').length },
{ value: 'panty packs', label: 'Panty Packs', count: clothingProducts.filter(p => p.category === 'panty packs').length },
{ value: 'underskirts', label: 'Underskirts', count: clothingProducts.filter(p => p.category === 'underskirts').length },
{ value: 'petticoats', label: 'Petticoats', count: clothingProducts.filter(p => p.category === 'petticoats').length },





];
