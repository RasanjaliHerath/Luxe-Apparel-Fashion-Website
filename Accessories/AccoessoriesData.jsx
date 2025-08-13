import { beltsproducts } from "./Belts.jsx";
import { Handbagsproducts } from "./Handbags.jsx";
import { jewelryproducts } from "./Jewelry.jsx";
import { sunglassesproducts } from "./Sunglasses.jsx";
import { Watchesproducts } from "./Watches.jsx";

// Combine all accessory products into a single array
export const products = [
	...Handbagsproducts,
	...sunglassesproducts,
	...Watchesproducts,
	...jewelryproducts,
	...beltsproducts
];
