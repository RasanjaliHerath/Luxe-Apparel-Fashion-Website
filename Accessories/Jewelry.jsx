import image1 from "../../assets/Accessories/Jewelry/J1.webp";
import image2 from "../../assets/Accessories/Jewelry/J2.webp";
import image3 from "../../assets/Accessories/Jewelry/J3.webp";
import image4 from "../../assets/Accessories/Jewelry/J4.webp";
import image5 from "../../assets/Accessories/Jewelry/J5.webp";
import image6 from "../../assets/Accessories/Jewelry/J6.webp";
import image7 from "../../assets/Accessories/Jewelry/J7.webp";
import image8 from "../../assets/Accessories/Jewelry/J8.webp";
import image9 from "../../assets/Accessories/Jewelry/J9.webp";
import image10 from "../../assets/Accessories/Jewelry/J10.webp";
import image11 from "../../assets/Accessories/Jewelry/J11.webp";
import image12 from "../../assets/Accessories/Jewelry/J12.webp";

export const jewelryproducts = [
  // Tiffany & Co. - 2 products (Diamond, Gold)
  {
    id: 18,
    name: "Diamond Necklace",
    price: "Rs.1500000",
    image: image1,
    category: "jewelry",
    rating: 4.8,
    reviews: 67,
    brand: "Tiffany & Co.",
    colors: ["platinum", "gold", "white-gold"],
    material: ["Diamond"]
  },
  {
    id: 20,
    name: "Gold and Pearl Bracelet",
    price: "Rs.1100000",
    image: image2,
    category: "jewelry",
    rating: 4.7,
    reviews: 58,
    brand: "Tiffany & Co.",
    colors: ["gold", "white"],
    material: ["Gold"]
  },

  // Mikimoto - 2 products (Pearl, Silver)
  {
    id: 19,
    name: "Pearl Earrings",
    price: "Rs.500000",
    image: image3,
    category: "jewelry",
    isNew: true,
    rating: 4.8,
    reviews: 45,
    brand: "Mikimoto",
    colors: ["white", "cream", "silver"],
    material: ["Pearl"]
  },
  {
    id: 21,
    name: "Silver Pearl Necklace",
    price: "Rs.900000",
    image: image4,
    category: "jewelry",
    rating: 4.6,
    reviews: 53,
    brand: "Mikimoto",
    colors: ["silver", "white"],
    material: ["Silver"]
  },

  // Hermès - 2 products (Leather, Platinum)
  {
    id: 22,
    name: "Hermès Leather Cuff",
    price: "Rs.1200000",
    image: image5,
    category: "jewelry",
    rating: 4.7,
    reviews: 40,
    brand: "Hermès",
    colors: ["brown", "tan"],
    isNew: false,
    material: ["Leather"]
  },
  {
    id: 23,
    name: "Hermès Platinum Ring",
    price: "Rs.1400000",
    image: image6,
    category: "jewelry",
    rating: 4.9,
    reviews: 60,
    brand: "Hermès",
    colors: ["platinum", "silver"],
    isNew: true,
    material: ["Platinum"]
  },

  // Rolex - 2 products (Gold, Diamond)
  {
    id: 24,
    name: "Rolex Gold Bracelet",
    price: "Rs.1300000",
    image: image7,
    category: "jewelry",
    rating: 4.8,
    reviews: 55,
    brand: "Rolex",
    colors: ["gold", "yellow"],
    isNew: false,
    material: ["Gold"]
  },
  {
    id: 25,
    name: "Rolex Diamond Studs",
    price: "Rs.1600000",
    image: image8,
    category: "jewelry",
    rating: 4.9,
    reviews: 52,
    brand: "Rolex",
    colors: ["clear", "silver"],
    isNew: true,
    material: ["Diamond"]
  },

  // Ray-Ban - 2 products (Silver, Pearl)
  {
    id: 26,
    name: "Ray-Ban Silver Pendant",
    price: "Rs.700000",
    image: image9,
    category: "jewelry",
    rating: 4.6,
    reviews: 48,
    brand: "Ray-Ban",
    colors: ["silver", "black"],
    material: ["Silver"]
  },
  {
    id: 27,
    name: "Ray-Ban Pearl Brooch",
    price: "Rs.850000",
    image: image10,
    category: "jewelry",
    rating: 4.7,
    reviews: 46,
    brand: "Ray-Ban",
    colors: ["white", "pearlescent"],
    material: ["Pearl"]
  },

  // Gucci - 2 products (Leather, Gold)
  {
    id: 28,
    name: "Gucci Leather Statement Ring",
    price: "Rs.1150000",
    image: image11,
    category: "jewelry",
    rating: 4.7,
    reviews: 44,
    brand: "Gucci",
    colors: ["black", "brown"],
    material: ["Leather"]
  },
  {
    id: 29,
    name: "Gucci Gold Charm Necklace",
    price: "Rs.1350000",
    image: image12,
    category: "jewelry",
    rating: 4.8,
    reviews: 50,
    brand: "Gucci",
    colors: ["gold", "yellow"],
    material: ["Gold"]
  }
];
