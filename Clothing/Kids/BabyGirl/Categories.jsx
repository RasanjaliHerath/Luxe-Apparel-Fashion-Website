
// Categories.jsx
import { BabyGirlApparel} from '../AllProducts';
export const clothingProducts = [
  ...BabyGirlApparel,
];


export const categories = [
 
 { value: 'all', label: 'All Categories', count: clothingProducts.length },


  // Baby Girl
{ value: 'babygirl-tops-t-shirts', label: 'Tops & T Shirts (Baby Girls)', count: clothingProducts.filter(p => p.category === 'babygirl-tops-t-shirts').length },
{ value: 'babygirl-dresses-pinafores', label: 'Dresses & Pinafores (Baby Girls)', count: clothingProducts.filter(p => p.category === 'babygirl-dresses-pinafores').length },
{ value: 'babygirl-sets-overalls', label: 'Sets & Overalls (Baby Girls)', count: clothingProducts.filter(p => p.category === 'babygirl-sets-overalls').length },
{ value: 'babygirl-dungarees', label: 'Dungarees (Baby Girls)', count: clothingProducts.filter(p => p.category === 'babygirl-dungarees').length },
{ value: 'babygirl-shorts-skirts', label: 'Shorts & Skirts (Baby Girls)', count: clothingProducts.filter(p => p.category === 'babygirl-shorts-skirts').length },
{ value: 'babygirl-bottoms', label: 'Bottoms (Baby Girls)', count: clothingProducts.filter(p => p.category === 'babygirl-bottoms').length },
{ value: 'babygirl-nightwear', label: 'Nightwear (Baby Girls)', count: clothingProducts.filter(p => p.category === 'babygirl-nightwear').length },
{ value: 'babygirl-outerwear', label: 'Outerwear (Baby Girls)', count: clothingProducts.filter(p => p.category === 'babygirl-outerwear').length },
{ value: 'babygirl-swimwear', label: 'Swimwear (Baby Girls)', count: clothingProducts.filter(p => p.category === 'babygirl-swimwear').length },




];
