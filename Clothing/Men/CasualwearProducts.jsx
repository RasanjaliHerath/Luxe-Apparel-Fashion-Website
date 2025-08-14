// CasualwearProducts.jsx
import image1 from '../../../assets/Clothing/Men/M1.webp';
import image2 from '../../../assets/Clothing/Men/M2.webp';
import image3 from '../../../assets/Clothing/Men/M3.webp';
import image4 from '../../../assets/Clothing/Men/M4.webp';
import image5 from '../../../assets/Clothing/Men/M5.webp';
import image6 from '../../../assets/Clothing/Men/M6.webp';

export const CasualwearProducts = [
  {
    id: 57,
    name: "Classic Pullover Hoodie",
    price: 2249,
    originalPrice: 2329,
    brand: "NIKE",
    category: "hoodies",
    gender: "casualwear",
    size: ["S", "M", "L", "XL", "XXL"],
    color: ["Black", "Gray", "Navy"],
    rating: 4.7,
    reviews: 210,
    isNew: true,
    isSale: true,
    image: image1,
    tags: ["comfortable", "casual", "hooded"]
  },
  {
    id: 58,
    name: "Slim Fit Polo T-Shirt",
    price: 1499,
    originalPrice: 1999,
    brand: "LACOSTE",
    category: "t-shirts-polos",
    gender: "casualwear",
    size: ["S", "M", "L", "XL"],
    color: ["White", "Black", "Light Blue"],
    rating: 4.8,
    reviews: 184,
    isNew: false,
    isSale: true,
    image: image2,
    tags: ["polo", "smart casual", "short sleeve"]
  },
  {
    id: 59,
    name: "Stretchy Skinny Tank Top",
    price: 899,
    originalPrice: null,
    brand: "H&M",
    category: "skinnies-tank-tops",
    gender: "casualwear",
    size: ["S", "M", "L", "XL"],
    color: ["Black", "White", "Gray"],
    rating: 4.5,
    reviews: 98,
    isNew: true,
    isSale: false,
    image: image3,
    tags: ["gym", "casual", "lightweight"]
  },
  {
    id: 60,
    name: "Smart Casual Button-Up Shirt",
    price: 1799,
    originalPrice: 2299,
    brand: "ZARA",
    category: "shirts",
    gender: "casualwear",
    size: ["S", "M", "L", "XL"],
    color: ["White", "Light Blue", "Pink", "Black"],
    rating: 4.6,
    reviews: 134,
    isNew: true,
    isSale: true,
    image: image4,
    tags: ["office", "smart", "button-up"]
  },
  {
    id: 61,
    name: "Tailored Summer Shorts",
    price: 1299,
    originalPrice: 1599,
    brand: "UNIQLO",
    category: "shorts",
    gender: "casualwear",
    size: ["S", "M", "L", "XL"],
    color: ["Khaki", "Navy", "Black"],
    rating: 4.4,
    reviews: 87,
    isNew: false,
    isSale: true,
    image: image5,
    tags: ["summer", "lightweight", "tailored"]
  },
  {
    id: 62,
    name: "Relaxed Fit Jogger Pants",
    price: 1999,
    originalPrice: 2499,
    brand: "ADIDAS",
    category: "bottoms",
    gender: "casualwear",
    size: ["S", "M", "L", "XL", "XXL"],
    color: ["Gray", "Black", "Navy"],
    rating: 4.8,
    reviews: 153,
    isNew: true,
    isSale: false,
    image: image6,
    tags: ["joggers", "relaxed", "athleisure"]
  }
];
