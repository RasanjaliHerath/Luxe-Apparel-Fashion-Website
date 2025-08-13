import image1 from "../../assets/Accessories/Watches/W1.webp";
import image2 from "../../assets/Accessories/Watches/W2.webp";
import image3 from "../../assets/Accessories/Watches/W3.webp";
import image4 from "../../assets/Accessories/Watches/W4.webp";
import image5 from "../../assets/Accessories/Watches/W5.webp";
import image6 from "../../assets/Accessories/Watches/W6.webp";
import image7 from "../../assets/Accessories/Watches/W7.webp";
import image8 from "../../assets/Accessories/Watches/W8.webp";
import image9 from "../../assets/Accessories/Watches/W9.webp";
import image10 from "../../assets/Accessories/Watches/W10.webp";

export const Watchesproducts = [
  // Brand: Rolex (2 products), Material: Silver, Gold
  {
    id: 8,
    name: "Swiss Luxury Watch",
    price: "Rs.350000",
    originalPrice: "Rs.400000",
    image: image1,
    category: "watches",
    isNew: true,
    rating: 4.9,
    reviews: 89,
    brand: "Rolex",
    colors: ["gold", "silver", "rose-gold"],
    material: ["Silver"]
  },
  {
    id: 9,
    name: "Rolex Gold Chronograph",
    price: "Rs.750000",
    image: image2,
    category: "watches",
    isNew: false,
    rating: 4.8,
    reviews: 72,
    brand: "Rolex",
    colors: ["gold", "black"],
    material: ["Gold"]
  },

  // Brand: Omega (2 products), Material: Platinum, Silver
  {
    id: 10,
    name: "Elegant Platinum Watch",
    price: "Rs.450000",
    image: image3,
    category: "watches",
    isNew: false,
    rating: 4.8,
    reviews: 75,
    brand: "Omega",
    colors: ["platinum", "silver"],
    material: ["Platinum"]
  },
  {
    id: 11,
    name: "Omega Silver Classic",
    price: "Rs.400000",
    image: image4,
    category: "watches",
    isNew: false,
    rating: 4.7,
    reviews: 65,
    brand: "Omega",
    colors: ["silver", "black"],
    material: ["Silver"]
  },

  // Brand: Tag Heuer (2 products), Material: Leather, Diamond
  {
    id: 12,
    name: "Tag Heuer Classic Leather Watch",
    price: "Rs.300000",
    image: image5,
    category: "watches",
    isNew: false,
    rating: 4.6,
    reviews: 80,
    brand: "Tag Heuer",
    colors: ["brown", "black"],
    material: ["Leather"]
  },
  {
    id: 13,
    name: "Tag Heuer Diamond Edition",
    price: "Rs.600000",
    image: image6,
    category: "watches",
    isNew: true,
    rating: 4.9,
    reviews: 50,
    brand: "Tag Heuer",
    colors: ["silver", "diamond"],
    material: ["Diamond"]
  },

  // Brand: Patek Philippe (2 products), Material: Pearl, Gold
  {
    id: 14,
    name: "Patek Philippe Pearl Watch",
    price: "Rs.1000000",
    image: image7,
    category: "watches",
    isNew: false,
    rating: 4.9,
    reviews: 40,
    brand: "Patek Philippe",
    colors: ["white", "pearl"],
    material: ["Pearl"]
  },
  {
    id: 15,
    name: "Patek Philippe Gold Prestige",
    price: "Rs.900000",
    image: image8,
    category: "watches",
    isNew: false,
    rating: 4.8,
    reviews: 45,
    brand: "Patek Philippe",
    colors: ["gold", "black"],
    material: ["Gold"]
  },

  // Brand: Audemars Piguet (2 products), Material: Platinum, Leather
  {
    id: 16,
    name: "Audemars Piguet Platinum Royal Oak",
    price: "Rs.1200000",
    image: image9,
    category: "watches",
    isNew: true,
    rating: 4.9,
    reviews: 60,
    brand: "Audemars Piguet",
    colors: ["platinum", "blue"],
    material: ["Platinum"]
  },
  {
    id: 17,
    name: "Audemars Piguet Leather Strap",
    price: "Rs.850000",
    image: image10,
    category: "watches",
    isNew: false,
    rating: 4.7,
    reviews: 55,
    brand: "Audemars Piguet",
    colors: ["brown", "black"],
    material: ["Leather"]
  }
];
