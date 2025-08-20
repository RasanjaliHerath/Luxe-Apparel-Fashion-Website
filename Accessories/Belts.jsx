import image1 from "../../assets/Accessories/Belt/Belt1.Webp";
import image2 from "../../assets/Accessories/Belt/Belt2.webp";
import image3 from "../../assets/Accessories/Belt/Belt3.webp";
import image4 from "../../assets/Accessories/Belt/Belt4.webp";
import image5 from "../../assets/Accessories/Belt/Belt5.webp";
import image6 from "../../assets/Accessories/Belt/Belt6.webp";
import image7 from "../../assets/Accessories/Belt/Belt7.webp";
import image8 from "../../assets/Accessories/Belt/Belt8.webp";
import image9 from "../../assets/Accessories/Belt/Belt9.webp";
import image10 from "../../assets/Accessories/Belt/Belt10.webp";  

export const beltsproducts = [
  // Hermès - 2 products, materials: Leather, Gold
  {
    id: 40,
    name: "Hermès Classic Leather Belt",
    price: "Rs.120000",
    image: image1,
    category: "belts",
    rating: 4.9,
    reviews: 110,
    brand: "Hermès",
    colors: ["brown", "black"],
    material: ["Leather"]
  },
  {
    id: 41,
    name: "Hermès Gold Buckle Belt",
    price: "Rs.145000",
    image: image2,
    category: "belts",
    rating: 4.8,
    reviews: 90,
    brand: "Hermès",
    colors: ["black", "gold"],
    material: ["Gold"]
  },

  // Gucci - 2 products, materials: Leather, Silver
  {
    id: 42,
    name: "Gucci Signature Leather Belt",
    price: "Rs.95000",
    image: image3,
    category: "belts",
    rating: 4.7,
    reviews: 85,
    brand: "Gucci",
    colors: ["brown", "tan"],
    material: ["Leather"]
  },
  {
    id: 43,
    name: "Gucci Silver Accent Belt",
    price: "Rs.105000",
    image: image4,
    category: "belts",
    rating: 4.6,
    reviews: 78,
    brand: "Gucci",
    colors: ["black", "silver"],
    material: ["Silver"]
  },

  // Prada - 2 products, materials: Platinum, Pearl (added as per luxury belts trend)
  {
    id: 44,
    name: "Prada Platinum Shine Belt",
    price: "Rs.130000",
    image: image5,
    category: "belts",
    rating: 4.7,
    reviews: 70,
    brand: "Prada",
    colors: ["platinum", "gray"],
    material: ["Platinum"]
  },
  {
    id: 45,
    name: "Prada Pearl Embellished Belt",
    price: "Rs.110000",
    image: image6,
    category: "belts",
    rating: 4.8,
    reviews: 65,
    brand: "Prada",
    colors: ["white", "cream"],
    material: ["Pearl"]
  },

  // Additional - to cover Rolex and Tiffany & Co. in belts (less typical but for fulfillment), assign materials Leather and Gold
  {
    id: 46,
    name: "Rolex Classic Leather Belt",
    price: "Rs.115000",
    image: image7,
    category: "belts",
    rating: 4.5,
    reviews: 55,
    brand: "Rolex",
    colors: ["brown", "black"],
    material: ["Leather"]
  },
  {
    id: 47,
    name: "Tiffany Gold Accent Belt",
    price: "Rs.125000",
    image: image8,
    category: "belts",
    rating: 4.6,
    reviews: 60,
    brand: "Tiffany & Co.",
    colors: ["gold", "black"],
    material: ["Gold"]
  },

  // Ray-Ban and Mikimoto - luxury belts with Silver and Diamond materials
  {
    id: 48,
    name: "Ray-Ban Silver Edition Belt",
    price: "Rs.98000",
    image: image9,
    category: "belts",
    rating: 4.4,
    reviews: 52,
    brand: "Ray-Ban",
    colors: ["silver", "gray"],
    material: ["Silver"]
  },
  {
    id: 49,
    name: "Mikimoto Diamond-Inlay Belt",
    price: "Rs.145000",
    image: image10,
    category: "belts",
    rating: 4.7,
    reviews: 47,
    brand: "Mikimoto",
    colors: ["black", "diamond"],
    material: ["Diamond"]
  }
];
