// BottomsProducts.jsx

import image1 from '../../../assets/Clothing/Unisex/UB1.webp';
import image2 from '../../../assets/Clothing/Unisex/UB2.webp';
import image3 from '../../../assets/Clothing/Unisex/UB3.webp';
import image4 from '../../../assets/Clothing/Unisex/UB4.webp';
export const BottomsProducts = [
  {
    id: 49,
    name: "Classic Slim Fit Joggers",
    price: 4559,
    originalPrice: 5479,
    brand: "ADIDAS",
    category: "joggers",
    gender: "Bottoms",
    size: ["S", "M", "L", "XL", "XXL"],
    color: ["Black", "Navy", "Gray"],
    rating: 4.6,
    reviews: 142,
    isNew: true,
    isSale: true,
    image: image1,
    tags: ["slim fit", "casual", "athleisure"]
  },
  {
    id: 50,
    name: "Relaxed Fit Cargo Joggers",
    price: 1569,
    originalPrice: null,
    brand: "ZARA",
    category: "joggers",
    gender: "Bottoms",
    size: ["S", "M", "L", "XL"],
    color: ["Olive", "Beige", "Black"],
    rating: 4.8,
    reviews: 89,
    isNew: false,
    isSale: false,
    image: image2,
    tags: ["cargo", "streetwear", "utility"]
  },
  {
    id: 51,
    name: "Lightweight Summer Shorts",
    price: 2339,
    originalPrice: 2549,
    brand: "H&M",
    category: "shorts",
    gender: "Bottoms",
    size: ["S", "M", "L", "XL"],
    color: ["Khaki", "Navy", "Black"],
    rating: 4.5,
    reviews: 76,
    isNew: true,
    isSale: true,
    image: image3,
    tags: ["summer", "casual", "lightweight"]
  },
  {
    id: 52,
    name: "Sport Performance Shorts",
    price: 4500,
    originalPrice: null,
    brand: "NIKE",
    category: "shorts",
    gender: "Bottoms",
    size: ["S", "M", "L", "XL", "XXL"],
    color: ["Black", "Gray", "White"],
    rating: 4.7,
    reviews: 101,
    isNew: false,
    isSale: false,
    image: image4,
    tags: ["sport", "breathable", "training"]
  }
];
