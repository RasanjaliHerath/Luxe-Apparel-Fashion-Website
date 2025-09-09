// TopsProducts.jsx
import image1 from '../../../assets/Clothing/Unisex/UT1.webp';
import image2 from '../../../assets/Clothing/Unisex/UT2.webp';
import image3 from '../../../assets/Clothing/Unisex/UT3.webp';
import image4 from '../../../assets/Clothing/Unisex/UT4.webp';

export const TopsProducts = [
  {
    id: 53,
    name: "Classic Cotton T-Shirt",
    price: 1000,
    originalPrice: 1569,
    brand: "ZARA",
    category: "t-shirts",
    gender: "Tops",
    size: ["S", "M", "L", "XL"],
    color: ["White", "Black", "Navy"],
    rating: 4.6,
    reviews: 98,
    isNew: true,
    isSale: true,
    image: image1,
    tags: ["casual", "comfortable", "everyday"]
  },
  {
    id: 54,
    name: "Graphic Print T-Shirt",
    price: 1000,
    originalPrice: null,
    brand: "H&M",
    category: "t-shirts",
    gender: "Tops",
    size: ["S", "M", "L", "XL"],
    color: ["Gray", "Black", "White"],
    rating: 4.7,
    reviews: 120,
    isNew: false,
    isSale: false,
    image: image2,
    tags: ["graphic", "trendy", "streetwear"]
  },
  {
    id: 55,
    name: "Cozy Fleece Hoodie",
    price: 2589,
    originalPrice: 2909,
    brand: "UNIQLO",
    category: "hoodies",
    gender: "Tops",
    size: ["S", "M", "L", "XL"],
    color: ["Black", "Gray", "Beige"],
    rating: 4.8,
    reviews: 85,
    isNew: true,
    isSale: true,
    image: image3,
    tags: ["warm", "casual", "winter"]
  },
  {
    id: 56,
    name: "Oversized Street Hoodie",
    price: 1000,
    originalPrice: null,
    brand: "NIKE",
    category: "hoodies",
    gender: "Tops",
    size: ["S", "M", "L", "XL"],
    color: ["White", "Black", "Olive"],
    rating: 4.9,
    reviews: 102,
    isNew: false,
    isSale: false,
    image: image4,
    tags: ["streetwear", "oversized", "trendy"]
  }
];
