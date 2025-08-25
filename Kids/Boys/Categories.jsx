
// Categories.jsx
import { BoysApparel} from '../AllProducts';
export const clothingProducts = [
  ...BoysApparel,
  
];


export const categories = [

   { value: 'all', label: 'All Categories', count: clothingProducts.length },


// Boys
{ value: 'boys-polos', label: 'Polos (Boys)', count: clothingProducts.filter(p => p.category === 'boys-polos').length },
{ value: 'boys-t-shirts', label: 'T Shirts (Boys)', count: clothingProducts.filter(p => p.category === 'boys-t-shirts').length },
{ value: 'boys-shirts', label: 'Shirts (Boys)', count: clothingProducts.filter(p => p.category === 'boys-shirts').length },
{ value: 'boys-shorts', label: 'Shorts (Boys)', count: clothingProducts.filter(p => p.category === 'boys-shorts').length },
{ value: 'boys-coord-sets-dungarees', label: 'Co-ord Sets & Dungarees (Boys)', count: clothingProducts.filter(p => p.category === 'boys-coord-sets-dungarees').length },
{ value: 'boys-bottoms', label: 'Bottoms (Boys)', count: clothingProducts.filter(p => p.category === 'boys-bottoms').length },
{ value: 'boys-nightwear', label: 'Nightwear (Boys)', count: clothingProducts.filter(p => p.category === 'boys-nightwear').length },
{ value: 'boys-outerwear', label: 'Outerwear (Boys)', count: clothingProducts.filter(p => p.category === 'boys-outerwear').length },
{ value: 'boys-swimwear', label: 'Swimwear (Boys)', count: clothingProducts.filter(p => p.category === 'boys-swimwear').length },
{ value: 'boys-innerwear', label: 'Innerwear (Boys)', count: clothingProducts.filter(p => p.category === 'boys-innerwear').length },




];
