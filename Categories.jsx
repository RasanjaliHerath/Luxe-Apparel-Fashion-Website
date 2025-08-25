
// Categories.jsx
import { WomenProducts, MenProducts, KidsProducts, UnisexProducts } from './AllProducts';
export const clothingProducts = [
  ...WomenProducts,
  ...MenProducts,
  ...KidsProducts,
  ...UnisexProducts,
];


export const categories = [
  { value: 'all', label: 'All Categories', count: clothingProducts.length },

  // Existing broad categories
  { value: 'dresses', label: 'Dresses', count: clothingProducts.filter(p => p.category === 'dresses').length },
  { value: 'suits', label: 'Suits', count: clothingProducts.filter(p => p.category === 'suits').length },
  { value: 'blazers', label: 'Blazers', count: clothingProducts.filter(p => p.category === 'blazers').length },
  { value: 'shirts', label: 'Shirts & Blouses', count: clothingProducts.filter(p => p.category === 'shirts').length },
  { value: 'jeans', label: 'Jeans', count: clothingProducts.filter(p => p.category === 'jeans').length },
  { value: 'sweaters', label: 'Sweaters', count: clothingProducts.filter(p => p.category === 'sweaters').length },
  { value: 't-shirts', label: 'T-Shirts', count: clothingProducts.filter(p => p.category === 't-shirts').length },
  { value: 'coats', label: 'Coats & Outerwear', count: clothingProducts.filter(p => p.category === 'coats').length },
  { value: 'jackets', label: 'Jackets', count: clothingProducts.filter(p => p.category === 'jackets').length },

  // Unisex (Tops & Bottoms)
  { value: 'hoodies', label: 'Hoodies', count: clothingProducts.filter(p => p.category === 'hoodies').length },
  { value: 'joggers', label: 'Joggers', count: clothingProducts.filter(p => p.category === 'joggers' || p.category === 'pants').length },
  { value: 'shorts', label: 'Shorts', count: clothingProducts.filter(p => p.category === 'shorts').length },

  // Men
  {
    value: 'casualwear-men',
    label: 'Casualwear (Men)',
    count: clothingProducts.filter(p =>
      ['hoodies', 't-shirts', 'polos', 'skinnies', 'tank tops', 'shirts', 'shorts', 'bottoms'].includes(p.category) && p.gender === 'men'
    ).length
  },
  {
    value: 'formalwear-men',
    label: 'Formalwear (Men)',
    count: clothingProducts.filter(p =>
      ['shirts', 'pants', 'trousers', 'blazers'].includes(p.category) && p.gender === 'men'
    ).length
  },
  {
    value: 'underwear-men',
    label: 'Underwear & Socks (Men)',
    count: clothingProducts.filter(p =>
      ['briefs', 'trunks'].includes(p.category) && p.gender === 'men'
    ).length
  },

  // Women
  {
    value: 'casualwear-women',
    label: 'Casualwear (Women)',
    count: clothingProducts.filter(p =>
      ['tops & t shirts', 'shirts', 'skirts & shorts', 'bottoms', 'jumpsuits & playsuits', 'jackets', 'kaftans & tunics'].includes(p.category) && p.gender === 'women'
    ).length
  },
  {
    value: 'formalwear-women',
    label: 'Formalwear (Women)',
    count: clothingProducts.filter(p =>
      ['dresses', 'shirts & tops', 'pants & trousers', 'skirts', 'blazers & coats'].includes(p.category) && p.gender === 'women'
    ).length
  },
  {
    value: 'nightwear-women',
    label: 'Nightwear (Women)',
    count: clothingProducts.filter(p =>
      ['night shirts', 'nightgowns & chemises', 'robes', 'pyjama sets', 'pyjama tops', 'pyjama bottoms'].includes(p.category) && p.gender === 'women'
    ).length
  },
  {
    value: 'lingerie',
    label: 'Lingerie (Women)',
    count: clothingProducts.filter(p =>
      ['accessories', 'bras', 'briefs', 'panty packs', 'underskirts', 'petticoats'].includes(p.category) && p.gender === 'women'
    ).length
  },
  {
    value: 'swim-beachwear',
    label: 'Swim & Beachwear (Women)',
    count: clothingProducts.filter(p =>
      ['swim tops', 'swim bottoms', 'winterwear', 'cardigans'].includes(p.category) && p.gender === 'women'
    ).length
  },

  // Kids
  {
    value: 'unisex-apparel-kids',
    label: 'Unisex Apparel (Kids)',
    count: clothingProducts.filter(p =>
      ['tops & t shirts', 'bottoms', 'nightwear', 'shorts', 't shirts'].includes(p.category) && p.gender === 'kids'
    ).length
  },
  {
    value: 'girls-apparel',
    label: 'Girls Apparel',
    count: clothingProducts.filter(p =>
      ['polos', 'dresses & pinafores', 't shirts & tops', 'jumpsuits & rompers', 'co-ord sets', 'bottoms', 'shorts & skirts', 'nightwear', 'cardigans & sweaters', 'outerwear', 'swimwear', 'innerwear'].includes(p.category) && p.gender === 'kids'
    ).length
  },
  {
    value: 'boys-apparel',
    label: 'Boys Apparel',
    count: clothingProducts.filter(p =>
      ['polos', 't shirts', 'shirts', 'shorts', 'co-ord sets & dungarees', 'bottoms', 'nightwear', 'outerwear', 'swimwear', 'innerwear'].includes(p.category) && p.gender === 'kids'
    ).length
  },
  {
    value: 'baby-girl-apparel',
    label: 'Baby Girl Apparel',
    count: clothingProducts.filter(p =>
      ['tops & t shirts', 'dresses & pinafores', 'sets & overalls', 'dungarees', 'shorts & skirts', 'bottoms', 'nightwear', 'outerwear', 'swimwear'].includes(p.category) && p.gender === 'kids'
    ).length
  },
  {
    value: 'baby-boy-apparel',
    label: 'Baby Boy Apparel',
    count: clothingProducts.filter(p =>
      ['tops & t shirts', 'sets & overalls', 'shorts', 'bottoms', 'nightwear', 'swimwear'].includes(p.category) && p.gender === 'kids'
    ).length
  },
];
