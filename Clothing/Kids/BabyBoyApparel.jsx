import image1 from "../../../assets/Clothing/Kids/Babyboy1.webp";
import image2 from "../../../assets/Clothing/Kids/Babyboy2.webp";
import image3 from "../../../assets/Clothing/Kids/Babyboy3.webp";
import image4 from "../../../assets/Clothing/Kids/Babyboy4.webp";
import image5 from "../../../assets/Clothing/Kids/Babyboys5.webp";
import image6 from "../../../assets/Clothing/Kids/Babyboy6.webp";
import image7 from "../../../assets/Clothing/Kids/Babyboy7.webp";
import image8 from "../../../assets/Clothing/Kids/Babyboy8.webp";   
import image9 from "../../../assets/Clothing/Kids/Babyboy9.webp";
import image10 from "../../../assets/Clothing/Kids/Babyboy10.webp";
import image11 from "../../../assets/Clothing/Kids/Babyboy11.webp";
import image12 from "../../../assets/Clothing/Kids/Babyboy12.webp";

export const BabyBoyApparel = [
  // Tops & T-Shirts
  {
    id: 1,
    name: "Graphic Print T-Shirt",
    price: 999,
    brand: "H&M",
    category: "babyboy-tops-t-shirts", // updated
    gender: "babyboy",
    size: ["2Y", "3Y", "4Y", "5Y"],
    color: ["Blue", "White"],
    rating: 4.5,
    reviews: 42,
    isNew: true,
    isSale: false,
    image: image1,
    tags: ["casual", "cotton", "comfortable"]
  },
  {
    id: 2,
    name: "Striped Cotton Tee",
    price: 899,
    brand: "GAP",
    category: "babyboy-tops-t-shirts", // updated
    gender: "babyboy",
    size: ["2Y", "3Y", "4Y", "5Y"],
    color: ["Navy", "White"],
    rating: 4.6,
    reviews: 38,
    isNew: false,
    isSale: true,
    image: image2,
    tags: ["striped", "casual", "playwear"]
  },

  // Sets & Overalls
  {
    id: 3,
    name: "Cozy Winter Overall Set",
    price: 2499,
    brand: "ZARA",
    category: "babyboy-sets-overalls", // updated
    gender: "babyboy",
    size: ["2Y", "3Y", "4Y", "5Y"],
    color: ["Grey", "Navy"],
    rating: 4.7,
    reviews: 56,
    isNew: false,
    isSale: true,
    image: image3,
    tags: ["warm", "winter", "cozy"]
  },
  {
    id: 4,
    name: "Summer Linen Overall",
    price: 1999,
    brand: "NEXT",
    category: "babyboy-sets-overalls", // updated
    gender: "babyboy",
    size: ["2Y", "3Y", "4Y", "5Y"],
    color: ["Beige", "Light Blue"],
    rating: 4.4,
    reviews: 29,
    isNew: true,
    isSale: false,
    image: image4,
    tags: ["lightweight", "summer", "play"]
  },

  // Shorts
  {
    id: 5,
    name: "Casual Cotton Shorts",
    price: 799,
    brand: "GAP", 
    category: "babyboy-shorts", // updated
    gender: "babyboy",
    size: ["2Y", "3Y", "4Y", "5Y"],
    color: ["Beige", "Olive"],
    rating: 4.4,
    reviews: 39,
    isNew: false,
    isSale: false,
    image: image5,
    tags: ["summer", "casual", "playwear"]
  },
  {
    id: 6,
    name: "Denim Cargo Shorts",
    price: 999,
    brand: "H&M",
    category: "babyboy-shorts", // updated
    gender: "babyboy",
    size: ["2Y", "3Y", "4Y", "5Y"],
    color: ["Blue", "Dark Wash"],
    rating: 4.3,
    reviews: 31,
    isNew: true,
    isSale: true,
    image: image6,
    tags: ["denim", "durable", "outdoor"]
  },

  // Bottoms
  {
    id: 7,
    name: "Stretch Fit Jeans",
    price: 1299,
    brand: "LEVI'S",
    category: "babyboy-bottoms", // updated
    gender: "babyboy",
    size: ["2Y", "3Y", "4Y", "5Y"],
    color: ["Blue", "Dark Wash"],
    rating: 4.6,
    reviews: 48,
    isNew: false,
    isSale: true,
    image: image7,
    tags: ["denim", "durable", "classic"]
  },
  {
    id: 8,
    name: "Soft Knit Joggers",
    price: 899,
    brand: "CARTER'S",
    category: "babyboy-bottoms", // updated
    gender: "babyboy",
    size: ["2Y", "3Y", "4Y", "5Y"],
    color: ["Gray", "Navy"],
    rating: 4.7,
    reviews: 36,
    isNew: true,
    isSale: false,
    image: image8,
    tags: ["joggers", "comfortable", "everyday"]
  },

  // Nightwear
  {
    id: 9,
    name: "Soft Cotton Pajama Set",
    price: 1099,
    brand: "CARTER'S",
    category: "babyboy-nightwear", // updated
    gender: "babyboy",
    size: ["2Y", "3Y", "4Y", "5Y"],
    color: ["Light Blue", "White"],
    rating: 4.8,
    reviews: 63,
    isNew: true,
    isSale: false,
    image: image9,
    tags: ["sleepwear", "soft", "breathable"]
  },
  {
    id: 10,
    name: "Flannel Sleepwear Set",
    price: 1299,
    brand: "H&M",
    category: "babyboy-nightwear", // updated
    gender: "babyboy",
    size: ["2Y", "3Y", "4Y", "5Y"],
    color: ["Red", "Black"],
    rating: 4.9,
    reviews: 41,
    isNew: false,
    isSale: true,
    image: image10,
    tags: ["warm", "winter", "cozy"]
  },

  // Swimwear
  {
    id: 11,
    name: "Printed Swim Shorts",
    price: 899,
    brand: "NEXT",
    category: "babyboy-swimwear", // updated
    gender: "babyboy",
    size: ["2Y", "3Y", "4Y", "5Y"],
    color: ["Red", "Blue"],
    rating: 4.5,
    reviews: 37,
    isNew: false,
    isSale: true,
    image: image11,
    tags: ["beach", "summer", "pool"]
  },
  {
    id: 12,
    name: "Nautical Print Rash Guard Set",
    price: 1499,
    brand: "ZARA",
    category: "babyboy-swimwear", // updated
    gender: "babyboy",
    size: ["2Y", "3Y", "4Y", "5Y"],
    color: ["Navy", "White"],
    rating: 4.6,
    reviews: 28,
    isNew: true,
    isSale: false,
    image: image12,
    tags: ["rashguard", "beach", "sun-protection"]
  }
];
