
// Categories.jsx
import { CasualwearProducts } from '../AllProducts';
export const clothingProducts = [
  ...CasualwearProducts,

];


export const categories = [
  { value: 'all', label: 'All Categories', count: clothingProducts.length },

  // Existing broad categories
{ value: 'dresses-c', label: 'Dresses(Casualwear)', count: clothingProducts.filter(p => p.category === 'dresses-c').length },
{ value: 'tops & t shirts', label: 'Tops & T Shirts', count: clothingProducts.filter(p => p.category === 'tops & t shirts').length },
{ value: 'shirts', label: 'Shirts', count: clothingProducts.filter(p => p.category === 'shirts').length },
{ value: 'skirts & shorts', label: 'Skirts & Shorts', count: clothingProducts.filter(p => p.category === 'skirts & shorts').length },
{ value: 'bottoms', label: 'Bottoms', count: clothingProducts.filter(p => p.category === 'bottoms').length },
{ value: 'jumpsuits & playsuits', label: 'Jumpsuits & Playsuits', count: clothingProducts.filter(p => p.category === 'jumpsuits & playsuits').length },
{ value: 'jackets', label: 'Jackets', count: clothingProducts.filter(p => p.category === 'jackets').length },
{ value: 'kaftans & tunics', label: 'Kaftans & Tunics', count: clothingProducts.filter(p => p.category === 'kaftans & tunics').length },



];
