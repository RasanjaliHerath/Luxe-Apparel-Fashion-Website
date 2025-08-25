
// Categories.jsx
import { CasualwearProducts} from '../AllProducts';
export const clothingProducts = [
  ...CasualwearProducts,

];


export const categories = [
 { value: 'all', label: 'All Categories', count: clothingProducts.length },


// Men's clothing categories
{ value: 'hoodies', label: 'Hoodies(Casualwear)', count: clothingProducts.filter(p => p.category === 'hoodies').length },
{ value: 't-shirts-polos', label: 'T Shirts & Polos', count: clothingProducts.filter(p => p.category === 't-shirts-polos').length },
{ value: 'skinnies-tank-tops', label: 'Skinnies & Tank Tops(Casualwear)', count: clothingProducts.filter(p => p.category === 'skinnies-tank-tops').length },
{ value: 'shirts', label: 'Shirts(Casualwear)', count: clothingProducts.filter(p => p.category === 'shirts').length },
{ value: 'shorts', label: 'Shorts(Casualwear)', count: clothingProducts.filter(p => p.category === 'shorts').length },
{ value: 'bottoms', label: 'Bottoms(Casualwear)', count: clothingProducts.filter(p => p.category === 'bottoms').length },



];
