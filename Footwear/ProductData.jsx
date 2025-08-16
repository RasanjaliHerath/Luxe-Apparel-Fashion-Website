import { DressShoesproducts } from "./DressShoes.jsx";
import { Sneakersproducts } from "./LuxurySneakers.jsx";
import { Bootsproducts } from "./Boots.jsx";
import { Heelsproducts } from "./Heels.jsx";
import { Loafersproducts } from "./Loafers.jsx";

// Combine all shoes category products into a single array
export const products = [
  ...DressShoesproducts,
  ...Sneakersproducts,
  ...Bootsproducts,
  ...Heelsproducts,
  ...Loafersproducts
];
