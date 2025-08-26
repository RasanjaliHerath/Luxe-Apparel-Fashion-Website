
// Categories.jsx
import { UnisexApparel} from '../AllProducts';
export const clothingProducts = [
  ...UnisexApparel,

];


export const categories = [
  { value: 'all', label: 'All Categories', count: clothingProducts.length },


  // Unisex
 { value: 'unisex-tops-t-shirts', label: 'Tops & T Shirts (unisex)', count: clothingProducts.filter(p => p.category === 'unisex-tops-t-shirts').length },
{ value: 'unisex-bottoms'       , label: 'Bottoms (unisex)', count: clothingProducts.filter(p => p.category === 'unisex-bottoms').length },
{ value: 'unisex-nightwear'     , label: 'Nightwear (unisex)', count: clothingProducts.filter(p => p.category === 'unisex-nightwear').length },
{ value: 'unisex-shorts'        , label: 'Shorts (unisex)', count: clothingProducts.filter(p => p.category === 'unisex-shorts').length },
{ value: 'unisex-t-shirts'      , label: 'T Shirts (unisex)', count: clothingProducts.filter(p => p.category === 'unisex-t-shirts').length },







];
