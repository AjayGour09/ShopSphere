
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TOTAL_PRODUCTS = 20000;

const catalog = [
  {
    category: "Men",
    brands: ["Roadster", "Puma", "Nike", "Levis", "U.S. Polo"],
    types: ["Casual Shirt", "T-Shirt", "Jeans", "Jacket", "Hoodie"],
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    minPrice: 399,
    maxPrice: 4999,
  },
  {
    category: "Women",
    brands: ["Zara", "H&M", "Biba", "Libas", "Forever 21"],
    types: ["Fashion Dress", "Kurti", "Top", "Jeans", "Saree"],
    images: [
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800",
      "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    minPrice: 499,
    maxPrice: 5999,
  },
  {
    category: "Shoes",
    brands: ["Nike", "Adidas", "Puma", "Reebok", "Skechers"],
    types: ["Running Shoes", "Sneakers", "Casual Shoes", "Sports Shoes"],
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
    ],
    sizes: ["6", "7", "8", "9", "10"],
    minPrice: 799,
    maxPrice: 9999,
  },
  {
    category: "Watches",
    brands: ["Casio", "Fossil", "Titan", "Sonata", "Timex"],
    types: ["Analog Watch", "Digital Watch", "Smart Watch"],
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800",
    ],
    sizes: ["Free Size"],
    minPrice: 999,
    maxPrice: 14999,
  },
  {
    category: "Bags",
    brands: ["Lavie", "Baggit", "Skybags", "American Tourister"],
    types: ["Handbag", "Backpack", "Shoulder Bag", "Travel Bag"],
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
    ],
    sizes: ["Free Size"],
    minPrice: 499,
    maxPrice: 7999,
  },
  {
    category: "Kids",
    brands: ["Hopscotch", "FirstCry", "Babyhug", "Carter's"],
    types: ["Casual Outfit", "T-Shirt", "Dress", "Kids Shoes"],
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    minPrice: 299,
    maxPrice: 2999,
  },
  {
    category: "Mobiles",
    brands: ["Samsung", "Apple", "OnePlus", "Xiaomi", "Motorola"],
    types: ["Smartphone", "5G Smartphone", "Budget Smartphone"],
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
    ],
    sizes: [],
    minPrice: 5999,
    maxPrice: 99999,
  },
  {
    category: "Electronics",
    brands: ["Sony", "LG", "HP", "Dell", "Lenovo"],
    types: ["Laptop", "Headphones", "Speaker", "Monitor", "Keyboard"],
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    ],
    sizes: [],
    minPrice: 999,
    maxPrice: 149999,
  },
  {
    category: "Home & Kitchen",
    brands: ["Prestige", "Philips", "Bajaj", "Havells"],
    types: ["Mixer Grinder", "Cookware Set", "Air Fryer", "Kitchen Appliance"],
    images: [
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800",
    ],
    sizes: [],
    minPrice: 499,
    maxPrice: 19999,
  },
  {
    category: "Beauty",
    brands: ["Lakme", "Maybelline", "Mamaearth", "Nivea"],
    types: ["Face Cream", "Lipstick", "Face Wash", "Skincare Kit"],
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800",
    ],
    sizes: [],
    minPrice: 99,
    maxPrice: 4999,
  },
  {
    category: "Sports",
    brands: ["Decathlon", "Nike", "Adidas", "Puma"],
    types: ["Yoga Mat", "Football", "Cricket Kit", "Fitness Equipment"],
    images: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800",
    ],
    sizes: [],
    minPrice: 299,
    maxPrice: 14999,
  },
  {
    category: "Books",
    brands: ["Penguin", "HarperCollins", "Scholastic"],
    types: ["Fiction Book", "Educational Book", "Story Book", "Novel"],
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800",
    ],
    sizes: [],
    minPrice: 99,
    maxPrice: 1999,
  },
  {
    category: "Furniture",
    brands: ["IKEA", "Wakefit", "Godrej", "Nilkamal"],
    types: ["Office Chair", "Study Table", "Sofa", "Bookshelf"],
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800",
    ],
    sizes: [],
    minPrice: 999,
    maxPrice: 79999,
  },
  {
    category: "Toys",
    brands: ["LEGO", "Funskool", "Hot Wheels", "Mattel"],
    types: ["Building Blocks", "Toy Car", "Board Game", "Soft Toy"],
    images: [
      "https://images.unsplash.com/photo-1599623560574-39d485900c95?w=800",
    ],
    sizes: [],
    minPrice: 99,
    maxPrice: 9999,
  },
  {
    category: "Grocery",
    brands: ["Tata", "Fortune", "Aashirvaad", "Dabur"],
    types: ["Food Pack", "Cooking Oil", "Daily Essentials", "Snack Pack"],
    images: [
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800",
    ],
    sizes: [],
    minPrice: 20,
    maxPrice: 1999,
  },
];

const adjectives = [
  "Premium",
  "Classic",
  "Modern",
  "Stylish",
  "Comfortable",
  "Elegant",
  "Everyday",
  "Trendy",
  "Essential",
  "Lightweight",
];

const products = [];

for (let i = 0; i < TOTAL_PRODUCTS; i++) {
  const categoryIndex = i % catalog.length;
  const item = catalog[categoryIndex];

  const categoryNumber = Math.floor(i / catalog.length);
  const type = item.types[categoryNumber % item.types.length];
  const brand = item.brands[categoryNumber % item.brands.length];
  const adjective =
    adjectives[categoryNumber % adjectives.length];

  const priceRange = item.maxPrice - item.minPrice;
  const price =
    item.minPrice +
    Math.floor(
      (categoryNumber * 7919) % (priceRange + 1)
    );

  const modelNumber = String(i + 1).padStart(5, "0");

  const name = `${brand} ${adjective} ${type} ${modelNumber}`;

  const image =
    item.images[categoryNumber % item.images.length];

  products.push({
    name,
    sku: `SS-${String(i + 1).padStart(6, "0")}`,
    description: `${name}. A ${adjective.toLowerCase()} ${type.toLowerCase()} from ${brand}. Explore product details and availability at ShopSphere.`,
    price,
    oldPrice: Math.round(price * 1.25),
    category: item.category,
    subcategory: type,
    brand,
    image,
    images: [image],
    stock: 10 + ((i * 7) % 91),
    sizes: item.sizes,
    colors: [],
    attributes: {},
    isActive: true,
    isFeatured: i % 100 === 0,
  });
}

const outputPath = path.join(
  __dirname,
  "../data/products.json"
);

fs.writeFileSync(
  outputPath,
  JSON.stringify(products, null, 2),
  "utf-8"
);

console.log("Product generation completed!");
console.log("Total products:", products.length);
console.log("Output file:", outputPath);
