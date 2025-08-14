
// Categories.jsx
import { CasualwearProducts,UnderwearSocksProducts, FormalwearProducts} from './AllProducts';
export const clothingProducts = [
  ...CasualwearProducts,
  ...UnderwearSocksProducts,
  ...FormalwearProducts,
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


{ value: 'pants-trousers', label: 'Pants & Trousers(Formalwear)', count: clothingProducts.filter(p => p.category === 'pants-trousers').length },
{ value: 'blazers', label: 'Blazers(Formalwear)', count: clothingProducts.filter(p => p.category === 'blazers').length },
{ value: 'shirts-f', label: 'Shirts(Formalwear)', count: clothingProducts.filter(p => p.category === 'shirts-f').length },

{ value: 'briefs', label: 'Briefs', count: clothingProducts.filter(p => p.category === 'briefs').length },
{ value: 'trunks', label: 'Trunks', count: clothingProducts.filter(p => p.category === 'trunks').length },
{ value: 'underwear', label: 'Underwear', count: clothingProducts.filter(p => p.category === 'underwear').length },
{ value: 'socks', label: 'Socks', count: clothingProducts.filter(p => p.category === 'socks').length },

];
