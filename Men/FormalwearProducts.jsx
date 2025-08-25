// FormalwearProducts.jsx
import image1 from '../../../assets/Clothing/Men/MF1.webp';
import image2 from '../../../assets/Clothing/Men/MF2.webp';
import image3 from '../../../assets/Clothing/Men/MF3.webp';
import image4 from '../../../assets/Clothing/Men/MF4.webp';

export const FormalwearProducts = [
  {
    id: 63,
    name: "Formalwear Classic Oxford Shirt",
    price: 1279,
    originalPrice:1399,
    brand: "BASICS",
    category: "shirts-f",
    gender: "formalwear",
    size: ["XS", "S", "M", "L", "XL", "XXL"],
    color: ["White", "Light Blue", "Gray"],
    rating: 4.5,
    reviews: 65,
    isNew: true,
    isSale: true,
    image: image1,
    tags: ["formal", "shirt", "classic"]
  },
  {
    id: 64,
    name: "Formalwear Tailored Trousers",
    price: 2865,
    originalPrice: 2985,
    brand: "STREETWEAR",
    category: "pants-trousers",
    gender: "formalwear",
    size: ["S", "M", "L", "XL", "XXL"],
    color: ["Black", "Charcoal", "Navy"],
    rating: 4.7,
    reviews: 97,
    isNew: false,
    isSale: true,
    image: image2,
    tags: ["tailored", "formal", "trousers"]
  },
  {
    id: 65,
    name: "Formalwear Slim Fit Blazer",
    price: 5120,
    originalPrice: null,
    brand: "OUTDOOR",
    category: "blazers",
    gender: "formalwear",
    size: ["S", "M", "L", "XL"],
    color: ["Navy", "Black", "Gray"],
    rating: 4.6,
    reviews: 44,
    isNew: false,
    isSale: false,
    image: image3,
    tags: ["blazer", "slim fit", "office"]
  },
  {
    id: 66,
    name: "Formalwear Slim Fit Shirt",
    price: 2120,
    originalPrice: null,
    brand: "OUTDOOR",
    category: "shirts-f",
    gender: "formalwear",
    size: ["S", "M", "L", "XL"],
    color: ["White", "Light Blue", "Gray"],
    rating: 4.6,
    reviews: 44,
    isNew: false,
    isSale: false,
    image: image4,
    tags: ["shirt", "slim fit", "office", "formalwear"]
}

 

];
