
// Categories.jsx
import { CasualwearProducts, FormalwearProducts, LingerieProducts, NightwearProducts, SwimBeachwearProducts } from './AllProducts';
export const clothingProducts = [
  ...CasualwearProducts,
  ...NightwearProducts,
  ...LingerieProducts,
  ...FormalwearProducts,
  ...SwimBeachwearProducts,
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

{ value: 'dresses', label: 'Dresses(Formalwear)', count: clothingProducts.filter(p => p.category === 'dresses').length },
{ value: 'shirts & tops', label: 'Shirts & Tops', count: clothingProducts.filter(p => p.category === 'shirts & tops').length },
{ value: 'pants & trousers', label: 'Pants & Trousers', count: clothingProducts.filter(p => p.category === 'pants & trousers').length },
{ value: 'skirts', label: 'Skirts', count: clothingProducts.filter(p => p.category === 'skirts').length },
{ value: 'blazers & coats', label: 'Blazers & Coats', count: clothingProducts.filter(p => p.category === 'blazers & coats').length },

{ value: 'night shirts', label: 'Night Shirts', count: clothingProducts.filter(p => p.category === 'night shirts').length },
{ value: 'nightgowns & chemises', label: 'Nightgowns & Chemises', count: clothingProducts.filter(p => p.category === 'nightgowns & chemises').length },
{ value: 'robes', label: 'Robes', count: clothingProducts.filter(p => p.category === 'robes').length },
{ value: 'pyjama sets', label: 'Pyjama Sets', count: clothingProducts.filter(p => p.category === 'pyjama sets').length },
{ value: 'pyjama tops', label: 'Pyjama Tops', count: clothingProducts.filter(p => p.category === 'pyjama tops').length },
{ value: 'pyjama bottoms', label: 'Pyjama Bottoms', count: clothingProducts.filter(p => p.category === 'pyjama bottoms').length },

{ value: 'accessories', label: 'Accessories', count: clothingProducts.filter(p => p.category === 'accessories').length },
{ value: 'bras', label: 'Bras', count: clothingProducts.filter(p => p.category === 'bras').length },
{ value: 'briefs', label: 'Briefs', count: clothingProducts.filter(p => p.category === 'briefs').length },
{ value: 'panty packs', label: 'Panty Packs', count: clothingProducts.filter(p => p.category === 'panty packs').length },
{ value: 'underskirts', label: 'Underskirts', count: clothingProducts.filter(p => p.category === 'underskirts').length },
{ value: 'petticoats', label: 'Petticoats', count: clothingProducts.filter(p => p.category === 'petticoats').length },

{ value: 'swim tops', label: 'Swim Tops', count: clothingProducts.filter(p => p.category === 'swim tops').length },
{ value: 'swim bottoms', label: 'Swim Bottoms', count: clothingProducts.filter(p => p.category === 'swim bottoms').length },
{ value: 'winterwear', label: 'Winterwear', count: clothingProducts.filter(p => p.category === 'winterwear').length },
{ value: 'cardigans', label: 'Cardigans', count: clothingProducts.filter(p => p.category === 'cardigans').length },



  // Women
  // {
  //   value: 'casualwear-women',
  //   label: 'Casualwear (Women)',
  //   count: clothingProducts.filter(p =>
  //     ['tops & t shirts', 'shirts', 'skirts & shorts', 'bottoms', 'jumpsuits & playsuits', 'jackets', 'kaftans & tunics'].includes(p.category) && p.gender === 'women'
  //   ).length
  // },
  // {
  //   value: 'formalwear-women',
  //   label: 'Formalwear (Women)',
  //   count: clothingProducts.filter(p =>
  //     ['dresses', 'shirts & tops', 'pants & trousers', 'skirts', 'blazers & coats'].includes(p.category) && p.gender === 'women'
  //   ).length
  // },
  // {
  //   value: 'nightwear-women',
  //   label: 'Nightwear (Women)',
  //   count: clothingProducts.filter(p =>
  //     ['night shirts', 'nightgowns & chemises', 'robes', 'pyjama sets', 'pyjama tops', 'pyjama bottoms'].includes(p.category) && p.gender === 'women'
  //   ).length
  // },
  // {
  //   value: 'lingerie',
  //   label: 'Lingerie (Women)',
  //   count: clothingProducts.filter(p =>
  //     ['accessories', 'bras', 'briefs', 'panty packs', 'underskirts', 'petticoats'].includes(p.category) && p.gender === 'women'
  //   ).length
  // },
  // {
  //   value: 'swim-beachwear',
  //   label: 'Swim & Beachwear (Women)',
  //   count: clothingProducts.filter(p =>
  //     ['swim tops', 'swim bottoms', 'winterwear', 'cardigans'].includes(p.category) && p.gender === 'women'
  //   ).length
  // },


];
