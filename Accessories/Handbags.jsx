import image1 from "../../assets/Accessories/Handbags/H1.webp";
import image2 from "../../assets/Accessories/Handbags/H2.webp";
import image3 from "../../assets/Accessories/Handbags/H3.webp";
import image4 from "../../assets/Accessories/Handbags/H4.webp";
import image5 from "../../assets/Accessories/Handbags/H5.webp";
import image6 from "../../assets/Accessories/Handbags/H6.webp";
import image7 from "../../assets/Accessories/Handbags/H7.webp";

export const Handbagsproducts = [
  {
    id: 1,
    name: "Designer Handbag",
    price: "Rs.200000",
    image: image1,
    category: "handbags",        // kept handbags as requested
    rating: 4.9,
    reviews: 156,
    brand: "Hermès",
    colors: ["black", "brown", "burgundy"],
    isNew: false,
    material: ["Leather"]
  },
  {
    id: 2,
    name: "Classic Leather Tote",
    price: "Rs.180000",
    image: image2,
    category: "handbags",
    rating: 4.7,
    reviews: 102,
    brand: "Prada",
    colors: ["brown", "tan"],
    isNew: false,
    material: ["Gold"]  // kept as it is
  },

  // Added handbag products for other specified brands, all with category "handbags"

  {
    id: 3,
    name: "Rolex Inspired Handbag",
    price: "Rs.220000",
    image: image3,
    category: "handbags",
    rating: 4.8,
    reviews: 88,
    brand: "Rolex",
    colors: ["green", "gold"],
    isNew: true,
    material: ["Platinum"]   // suitable, elegant and premium
  },
  {
    id: 4,
    name: "Tiffany Elegant Clutch",
    price: "Rs.195000",
    image: image4,
    category: "handbags",
    rating: 4.7,
    reviews: 70,
    brand: "Tiffany & Co.",
    colors: ["silver", "blue"],
    isNew: false,
    material: ["Silver"]
  },
  {
    id: 5,
    name: "Ray-Ban Stylish Handbag",
    price: "Rs.85000",
    image: image5,
    category: "handbags",
    rating: 4.5,
    reviews: 120,
    brand: "Ray-Ban",
    colors: ["black", "red"],
    isNew: false,
    material: ["Diamond"]  // premium detail inspired by Ray-Ban's style and luxury
  },
  {
    id: 6,
    name: "Gucci Signature Satchel",
    price: "Rs.175000",
    image: image6,
    category: "handbags",
    rating: 4.6,
    reviews: 90,
    brand: "Gucci",
    colors: ["brown", "gold"],
    isNew: false,
    material: ["Gold"]
  },
  {
    id: 7,
    name: "Mikimoto Pearl Handbag",
    price: "Rs.210000",
    image: image7,
    category: "handbags",
    rating: 4.9,
    reviews: 60,
    brand: "Mikimoto",
    colors: ["white", "cream"],
    isNew: true,
    material: ["Pearl"]
  },
];
