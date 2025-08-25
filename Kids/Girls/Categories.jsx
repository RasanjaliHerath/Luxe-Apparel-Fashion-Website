
// Categories.jsx
import { GirlsApparel} from '../AllProducts';
export const clothingProducts = [

  ...GirlsApparel,

];


export const categories = [
  { value: 'all', label: 'All Categories', count: clothingProducts.length },



  // Girls
 // Girls
{ value: 'girls-polos', label: 'Polos (Girls)', count: clothingProducts.filter(p => p.category === 'girls-polos').length },
{ value: 'girls-dresses-pinafores', label: 'Dresses & Pinafores (Girls)', count: clothingProducts.filter(p => p.category === 'girls-dresses-pinafores').length },
{ value: 'girls-t-shirts-tops', label: 'T Shirts & Tops (Girls)', count: clothingProducts.filter(p => p.category === 'girls-t-shirts-tops').length },
{ value: 'girls-jumpsuits-rompers', label: 'Jumpsuits & Rompers (Girls)', count: clothingProducts.filter(p => p.category === 'girls-jumpsuits-rompers').length },
{ value: 'girls-coord-sets', label: 'Co-ord Sets (Girls)', count: clothingProducts.filter(p => p.category === 'girls-coord-sets').length },
{ value: 'girls-bottoms', label: 'Bottoms (Girls)', count: clothingProducts.filter(p => p.category === 'girls-bottoms').length },
{ value: 'girls-shorts-skirts', label: 'Shorts & Skirts (Girls)', count: clothingProducts.filter(p => p.category === 'girls-shorts-skirts').length },
{ value: 'girls-nightwear', label: 'Nightwear (Girls)', count: clothingProducts.filter(p => p.category === 'girls-nightwear').length },
{ value: 'girls-cardigans-sweaters', label: 'Cardigans & Sweaters (Girls)', count: clothingProducts.filter(p => p.category === 'girls-cardigans-sweaters').length },
{ value: 'girls-outerwear', label: 'Outerwear (Girls)', count: clothingProducts.filter(p => p.category === 'girls-outerwear').length },
{ value: 'girls-swimwear', label: 'Swimwear (Girls)', count: clothingProducts.filter(p => p.category === 'girls-swimwear').length },
{ value: 'girls-innerwear', label: 'Innerwear (Girls)', count: clothingProducts.filter(p => p.category === 'girls-innerwear').length },





];
