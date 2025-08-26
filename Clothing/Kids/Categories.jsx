
// Categories.jsx
import { BabyBoyApparel,BoysApparel, BabyGirlApparel, GirlsApparel,UnisexApparel} from './AllProducts';
export const clothingProducts = [
  ...UnisexApparel,
  ...GirlsApparel,
  ...BabyGirlApparel,
  ...BoysApparel,
  ...BabyBoyApparel,
];


export const categories = [
  { value: 'all', label: 'All Categories', count: clothingProducts.length },


  // Unisex
 { value: 'unisex-tops-t-shirts', label: 'Tops & T Shirts (unisex)', count: clothingProducts.filter(p => p.category === 'unisex-tops-t-shirts').length },
{ value: 'unisex-bottoms'       , label: 'Bottoms (unisex)', count: clothingProducts.filter(p => p.category === 'unisex-bottoms').length },
{ value: 'unisex-nightwear'     , label: 'Nightwear (unisex)', count: clothingProducts.filter(p => p.category === 'unisex-nightwear').length },
{ value: 'unisex-shorts'        , label: 'Shorts (unisex)', count: clothingProducts.filter(p => p.category === 'unisex-shorts').length },
{ value: 'unisex-t-shirts'      , label: 'T Shirts (unisex)', count: clothingProducts.filter(p => p.category === 'unisex-t-shirts').length },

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

  // Boys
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

  // Baby Boy
 { value: 'babyboy-tops-t-shirts', label: 'Tops & T Shirts (Baby Boys)', count: clothingProducts.filter(p => p.category === 'babyboy-tops-t-shirts').length },
{ value: 'babyboy-sets-overalls', label: 'Sets & Overalls (Baby Boys)', count: clothingProducts.filter(p => p.category === 'babyboy-sets-overalls').length },
{ value: 'babyboy-shorts', label: 'Shorts (Baby Boys)', count: clothingProducts.filter(p => p.category === 'babyboy-shorts').length },
{ value: 'babyboy-bottoms', label: 'Bottoms (Baby Boys)', count: clothingProducts.filter(p => p.category === 'babyboy-bottoms').length },
{ value: 'babyboy-nightwear', label: 'Nightwear (Baby Boys)', count: clothingProducts.filter(p => p.category === 'babyboy-nightwear').length },
{ value: 'babyboy-swimwear', label: 'Swimwear (Baby Boys)', count: clothingProducts.filter(p => p.category === 'babyboy-swimwear').length },



];
