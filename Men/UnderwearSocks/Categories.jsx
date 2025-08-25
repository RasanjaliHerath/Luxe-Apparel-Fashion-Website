
// Categories.jsx
import { UnderwearSocksProducts} from '../AllProducts';
export const clothingProducts = [
  ...UnderwearSocksProducts,
];


export const categories = [
   { value: 'all', label: 'All Categories', count: clothingProducts.length },
  

{ value: 'briefs', label: 'Briefs', count: clothingProducts.filter(p => p.category === 'briefs').length },
{ value: 'trunks', label: 'Trunks', count: clothingProducts.filter(p => p.category === 'trunks').length },
{ value: 'underwear', label: 'Underwear', count: clothingProducts.filter(p => p.category === 'underwear').length },
{ value: 'socks', label: 'Socks', count: clothingProducts.filter(p => p.category === 'socks').length },

];
