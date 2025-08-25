
// Categories.jsx
import { BabyBoyApparel} from '../AllProducts';
export const clothingProducts = [
 
  ...BabyBoyApparel,
];


export const categories = [
  { value: 'all', label: 'All Categories', count: clothingProducts.length },

  // Baby Boy
 { value: 'babyboy-tops-t-shirts', label: 'Tops & T Shirts (Baby Boys)', count: clothingProducts.filter(p => p.category === 'babyboy-tops-t-shirts').length },
{ value: 'babyboy-sets-overalls', label: 'Sets & Overalls (Baby Boys)', count: clothingProducts.filter(p => p.category === 'babyboy-sets-overalls').length },
{ value: 'babyboy-shorts', label: 'Shorts (Baby Boys)', count: clothingProducts.filter(p => p.category === 'babyboy-shorts').length },
{ value: 'babyboy-bottoms', label: 'Bottoms (Baby Boys)', count: clothingProducts.filter(p => p.category === 'babyboy-bottoms').length },
{ value: 'babyboy-nightwear', label: 'Nightwear (Baby Boys)', count: clothingProducts.filter(p => p.category === 'babyboy-nightwear').length },
{ value: 'babyboy-swimwear', label: 'Swimwear (Baby Boys)', count: clothingProducts.filter(p => p.category === 'babyboy-swimwear').length },



];
