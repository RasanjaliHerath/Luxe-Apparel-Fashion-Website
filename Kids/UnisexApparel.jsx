import image1 from "../../../assets/Clothing/Kids/U1.webp";
import image2 from "../../../assets/Clothing/Kids/U2.webp";
import image3 from "../../../assets/Clothing/Kids/U3.webp";
import image4 from "../../../assets/Clothing/Kids/U4.webp";
import image5 from "../../../assets/Clothing/Kids/U5.webp";

export const UnisexApparel = [
  {
    id: 44,
    name: "Classic Cotton T-Shirt",
    price: 2500,
    originalPrice: 3000,
    brand: "UNIQLO",
    category: "unisex-tops-t-shirts", // updated
    gender: "unisex",
    size: ["XS", "S", "M", "L", "XL"],
    color: ["White", "Black", "Navy"],
    rating: 4.7,
    reviews: 112,
    isNew: true,
    isSale: true,
    image: image1,
    tags: ["casual", "cotton", "everyday"]
  },
  {
    id: 45,
    name: "Slim Fit Chinos",
    price: 4500,
    originalPrice: 6000,
    brand: "H&M",
    category: "unisex-bottoms", // updated
    gender: "unisex",
    size: ["XS", "S", "M", "L", "XL"],
    color: ["Beige", "Navy", "Black"],
    rating: 4.6,
    reviews: 85,
    isNew: false,
    isSale: true,
    image: image2,
    tags: ["smart", "comfortable", "versatile"]
  },
  {
    id: 46,
    name: "Cotton Pajama Set",
    price: 3500,
    originalPrice: 4500,
    brand: "MARKS & SPENCER",
    category: "unisex-nightwear", // updated
    gender: "unisex",
    size: ["S", "M", "L", "XL"],
    color: ["Gray", "Navy", "Light Blue"],
    rating: 4.8,
    reviews: 64,
    isNew: true,
    isSale: false,
    image: image3,
    tags: ["soft", "comfortable", "relax"]
  },
  {
    id: 47,
    name: "Casual Denim Shorts",
    price: 3000,
    originalPrice: 4000,
    brand: "LEVI'S",
    category: "unisex-shorts", // updated
    gender: "unisex",
    size: ["XS", "S", "M", "L", "XL"],
    color: ["Blue", "Black"],
    rating: 4.5,
    reviews: 73,
    isNew: false,
    isSale: true,
    image: image4,
    tags: ["denim", "casual", "summer"]
  },
  {
    id: 48,
    name: "Graphic Print T-Shirt",
    price: 2800,
    originalPrice: 3500,
    brand: "ZARA",
    category: "unisex-t-shirts", // updated
    gender: "unisex",
    size: ["XS", "S", "M", "L", "XL"],
    color: ["White", "Black", "Olive"],
    rating: 4.7,
    reviews: 98,
    isNew: true,
    isSale: false,
    image: image5,
    tags: ["graphic", "casual", "streetwear"]
  }
];
