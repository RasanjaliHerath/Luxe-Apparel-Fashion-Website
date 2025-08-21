import image1 from "../../../assets/Clothing/Women/WN1.webp";
import image2 from "../../../assets/Clothing/Women/WN2.webp";
import image3 from "../../../assets/Clothing/Women/WN3.webp";
import image4 from "../../../assets/Clothing/Women/WN4.webp";
import image5 from "../../../assets/Clothing/Women/WN5.webp";
import image6 from "../../../assets/Clothing/Women/WN6.webp";
import image7 from "../../../assets/Clothing/Women/WN7.webp";
import image8 from "../../../assets/Clothing/Women/WN8.webp";
import image9 from "../../../assets/Clothing/Women/WN9.webp";
import image10 from "../../../assets/Clothing/Women/WN10.webp";
import image11 from "../../../assets/Clothing/Women/WN11.webp";
import image12 from "../../../assets/Clothing/Women/WN12.webp";
import image13 from "../../../assets/Clothing/Women/WN13.webp";


export const NightwearProducts = [
  // Night Shirts
  {
    id: 122,
    name: "Cotton Night Shirt",
    price: 2000,
    brand: "ZARA",
    category: "night shirts",
    gender: "nightwear",
    size: ["S", "M", "L"],
    color: ["Blue", "White"],
    rating: 4.5,
    reviews: 95,
    isNew: true,
    isSale: false,
    image: image1,
    tags: ["cotton", "classic"]
  },
  {
    id: 123,
    name: "Linen Sleep Shirt",
    price: 2000,
    brand: "UNIQLO",
    category: "night shirts",
    gender: "nightwear",
    size: ["M", "L"],
    color: ["Beige", "Grey"],
    rating: 4.2,
    reviews: 88,
    isNew: false,
    isSale: true,
    image: image2,
    tags: ["linen", "relaxed"]
  },

  // Nightgowns & Chemises
  {
    id: 124,
    name: "Silk Chemise",
    price: 2000,
    brand: "VALENTINO",
    category: "nightgowns & chemises",
    gender: "nightwear",
    size: ["S", "M"],
    color: ["Red", "Black"],
    rating: 4.8,
    reviews: 134,
    isNew: true,
    isSale: false,
    image: image3,
    tags: ["silk", "luxury"]
  },
  {
    id: 125,
    name: "Floral Lace Nightgown",
    price: 2000,
    brand: "MASSIMO DUTTI",
    category: "nightgowns & chemises",
    gender: "nightwear",
    size: ["M", "L"],
    color: ["Pink", "White"],
    rating: 4.4,
    reviews: 76,
    isNew: false,
    isSale: true,
    image: image4,
    tags: ["lace", "floral"]
  },
  {
    id: 126,
    name: "Satin Long Gown",
    price: 2000,
    brand: "PRADA",
    category: "nightgowns & chemises",
    gender: "nightwear",
    size: ["L", "XL"],
    color: ["Champagne"],
    rating: 4.6,
    reviews: 104,
    isNew: false,
    isSale: false,
    image: image5,
    tags: ["satin", "luxury"]
  },

  // Robes
  {
    id: 127,
    name: "Plush Bathrobe",
    price: 2000,
    brand: "H&M",
    category: "robes",
    gender: "nightwear",
    size: ["M", "L", "XL"],
    color: ["White", "Grey"],
    rating: 4.7,
    reviews: 89,
    isNew: true,
    isSale: false,
    image: image6,
    tags: ["plush", "bathrobe"]
  },
  {
    id: 128,
    name: "Kimono Robe",
    price: 2000,
    brand: "GUCCI",
    category: "robes",
    gender: "nightwear",
    size: ["S", "M"],
    color: ["Black", "Olive"],
    rating: 4.3,
    reviews: 69,
    isNew: false,
    isSale: true,
    image: image7,
    tags: ["kimono", "robe"]
  },

  // Pyjama Sets
  {
    id: 129,
    name: "Cotton Pyjama Set",
    price: 2000,
    brand: "LEVI'S",
    category: "pyjama sets",
    gender: "nightwear",
    size: ["S", "M", "L"],
    color: ["Blue", "Green"],
    rating: 4.6,
    reviews: 105,
    isNew: true,
    isSale: false,
    image: image8,
    tags: ["cotton", "set"]
  },
  {
    id: 130,
    name: "Winter Flannel Set",
    price: 2000,
    brand: "GAP",
    category: "pyjama sets",
    gender: "nightwear",
    size: ["M", "L"],
    color: ["Red", "Plaid"],
    rating: 4.8,
    reviews: 94,
    isNew: false,
    isSale: false,
    image: image9,
    tags: ["flannel", "warm"]
  },

  // Pyjama Tops
  {
    id: 131,
    name: "Sleeveless Top",
    price: 2000,
    brand: "COS",
    category: "pyjama tops",
    gender: "nightwear",
    size: ["S", "M"],
    color: ["White", "Grey"],
    rating: 4.2,
    reviews: 70,
    isNew: true,
    isSale: false,
    image: image10,
    tags: ["sleeveless", "cool"]
  },
  {
    id: 132,
    name: "Relaxed Fit Tee",
    price: 2000,
    brand: "RALPH LAUREN",
    category: "pyjama tops",
    gender: "nightwear",
    size: ["M", "L"],
    color: ["Black", "Beige"],
    rating: 4.3,
    reviews: 61,
    isNew: false,
    isSale: true,
    image: image11,
    tags: ["relaxed", "tee"]
  },

  // Pyjama Bottoms
  {
    id: 133,
    name: "Drawstring Lounge Pants",
    price: 2000,
    brand: "ADIDAS",
    category: "pyjama bottoms",
    gender: "nightwear",
    size: ["M", "L", "XL"],
    color: ["Navy", "Black"],
    rating: 4.5,
    reviews: 87,
    isNew: false,
    isSale: false,
    image: image12,
    tags: ["drawstring", "pants"]
  },
  {
    id: 134,
    name: "Satin Pyjama Bottoms",
    price: 2000,
    brand: "DKNY",
    category: "pyjama bottoms",
    gender: "nightwear",
    size: ["S", "M"],
    color: ["Champagne", "Black"],
    rating: 4.7,
    reviews: 93,
    isNew: true,
    isSale: false,
    image: image13,
    tags: ["satin", "soft"]
  }
];
