// real product photos we actually have
import skilletImg from "../assets/images/skillet.png";
import platesImg from "../assets/images/plates.png";
import blenderImg from "../assets/images/blender.png";

// grabbing the extra gallery shots from unsplash so the pages aren't empty
// same size + quality on all of them to keep it consistent
const u = (id: string) => `https://images.unsplash.com/photo-${id}?w=500&q=80`;

export interface Product {
  id: string;
  title: string;
  price: string;
  category: "Cookware" | "Tableware" | "Appliances";
  subcategory: string;
  description: string;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  images: string[];
  specs: Record<string, string>;
}

export const mockProducts: Product[] = [
  {
    id: "1",
    title: "Signature Cast Iron Skillet",
    price: "145,000",
    category: "Cookware",
    subcategory: "Pots & Pans",
    description:
      "A heavy-duty cast iron skillet that holds heat beautifully for perfect searing. Comes pre-seasoned and ready to use straight out of the box. Great for the stovetop or the oven.",
    inStock: true,
    rating: 4.8,
    reviewCount: 112,
    images: [
      skilletImg,
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Material: "Cast Iron",
      Dimensions: "10 inch",
      Weight: "2.3 kg",
      Care: "Hand wash only",
    },
  },
  {
    id: "2",
    title: "Tri-Ply Stainless Steel Saucepan",
    price: "98,000",
    category: "Cookware",
    subcategory: "Pots & Pans",
    description:
      "A 2-litre saucepan with a tri-ply base for even heat and no hot spots. The stay-cool handle makes pouring safe and easy. Works on all stovetops including induction.",
    inStock: true,
    rating: 4.6,
    reviewCount: 87,
    images: [
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Material: "Stainless Steel",
      Capacity: "2 L",
      Compatibility: "Induction ready",
      Care: "Dishwasher safe",
    },
  },
  {
    id: "3",
    title: "Non-Stick Deep Frying Pan",
    price: "76,000",
    category: "Cookware",
    subcategory: "Pots & Pans",
    description:
      "A deep frying pan with a durable non-stick coating so food slides right off. The deep sides make it great for stir-fries and one-pan meals. Uses less oil for healthier cooking.",
    inStock: false,
    rating: 4.3,
    reviewCount: 54,
    images: [
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Material: "Aluminium",
      Coating: "Non-stick",
      Dimensions: "28 cm",
      Care: "Hand wash only",
    },
  },
  {
    id: "4",
    title: "Ceramic Coated Loaf Pan",
    price: "42,000",
    category: "Cookware",
    subcategory: "Bakeware",
    description:
      "A sturdy loaf pan with a ceramic coating that releases bread cleanly every time. The even heat spread gives you a nice golden crust. Perfect for banana bread and homemade loaves.",
    inStock: true,
    rating: 4.7,
    reviewCount: 63,
    images: [
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Material: "Carbon Steel",
      Coating: "Ceramic",
      Dimensions: "9 x 5 inch",
      Care: "Hand wash recommended",
    },
  },
  {
    id: "5",
    title: "Non-Stick Muffin Tray",
    price: "38,000",
    category: "Cookware",
    subcategory: "Bakeware",
    description:
      "A 12-cup muffin tray with a non-stick surface for easy release and quick cleanup. The rolled edges keep it from warping in the oven. Great for muffins, cupcakes and egg bites.",
    inStock: true,
    rating: 4.5,
    reviewCount: 41,
    images: [
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Material: "Carbon Steel",
      Cups: "12",
      Coating: "Non-stick",
      Care: "Dishwasher safe",
    },
  },
  {
    id: "6",
    title: "Hand-Glazed Ceramic Plate Set",
    price: "85,000",
    category: "Tableware",
    subcategory: "Dinnerware",
    description:
      "A set of four hand-glazed ceramic plates, each with a slightly unique finish. The wide rim and deep centre work for everything from pasta to salads. Microwave and dishwasher safe.",
    inStock: true,
    rating: 4.9,
    reviewCount: 138,
    images: [
      platesImg,
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Material: "Stoneware",
      Pieces: "4 plates",
      Dimensions: "27 cm",
      Care: "Dishwasher safe",
    },
  },
  {
    id: "7",
    title: "Porcelain Dinner Bowl Set",
    price: "72,000",
    category: "Tableware",
    subcategory: "Dinnerware",
    description:
      "A set of four deep porcelain bowls ideal for soups, cereal and rice dishes. The smooth glaze wipes clean and resists staining. Stackable design saves space in the cupboard.",
    inStock: true,
    rating: 4.6,
    reviewCount: 76,
    images: [
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Material: "Porcelain",
      Pieces: "4 bowls",
      Capacity: "600 ml",
      Care: "Dishwasher safe",
    },
  },
  {
    id: "8",
    title: "Matte Black Mug Set",
    price: "48,000",
    category: "Tableware",
    subcategory: "Dinnerware",
    description:
      "Four matte black mugs with a comfortable handle and a solid, weighty feel. They keep drinks warm a little longer thanks to the thick walls. A clean look for coffee or tea.",
    inStock: false,
    rating: 4.4,
    reviewCount: 59,
    images: [
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Material: "Stoneware",
      Pieces: "4 mugs",
      Capacity: "350 ml",
      Care: "Dishwasher safe",
    },
  },
  {
    id: "9",
    title: "Stainless Steel Cutlery Set",
    price: "115,000",
    category: "Tableware",
    subcategory: "Cutlery",
    description:
      "A 24-piece stainless steel cutlery set with a brushed matte finish. The balanced weight feels great in the hand and the edges are polished smooth. Service for six.",
    inStock: true,
    rating: 4.8,
    reviewCount: 94,
    images: [
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Material: "Stainless Steel",
      Pieces: "24",
      Finish: "Brushed matte",
      Care: "Dishwasher safe",
    },
  },
  {
    id: "10",
    title: "Chef's Knife with Wood Handle",
    price: "89,000",
    category: "Tableware",
    subcategory: "Cutlery",
    description:
      "An 8-inch chef's knife with a full-tang blade and a smooth wooden handle. It holds a sharp edge well and handles everything from chopping to slicing. A reliable everyday kitchen knife.",
    inStock: true,
    rating: 4.7,
    reviewCount: 108,
    images: [
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Material: "Stainless Steel",
      Blade: "8 inch",
      Handle: "Wood",
      Care: "Hand wash only",
    },
  },
  {
    id: "11",
    title: "Precision Power Blender",
    price: "290,000",
    category: "Appliances",
    subcategory: "Countertop",
    description:
      "A high-power blender that crushes ice and blends smoothies in seconds. The variable speed dial gives you control from a gentle mix to a full pulse. The jug is large enough for the whole family.",
    inStock: true,
    rating: 4.9,
    reviewCount: 201,
    images: [
      blenderImg,
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Power: "1200 W",
      Capacity: "1.5 L",
      Speeds: "Variable + pulse",
      Care: "Removable parts dishwasher safe",
    },
  },
  {
    id: "12",
    title: "4-Slice Stainless Toaster",
    price: "132,000",
    category: "Appliances",
    subcategory: "Countertop",
    description:
      "A four-slice toaster with wide slots that fit thick bread and bagels. Seven browning levels let everyone get their toast just right. The crumb tray slides out for easy cleaning.",
    inStock: true,
    rating: 4.5,
    reviewCount: 88,
    images: [
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Power: "1500 W",
      Slots: "4 wide",
      Settings: "7 browning levels",
      Material: "Stainless Steel",
    },
  },
  {
    id: "13",
    title: "Drip Coffee Maker",
    price: "168,000",
    category: "Appliances",
    subcategory: "Countertop",
    description:
      "A 12-cup drip coffee maker with a programmable timer so coffee is ready when you wake up. The reusable filter cuts down on waste. The warming plate keeps the pot hot for hours.",
    inStock: true,
    rating: 4.4,
    reviewCount: 73,
    images: [
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Power: "900 W",
      Capacity: "12 cups",
      Filter: "Reusable",
      Timer: "Programmable",
    },
  },
  {
    id: "14",
    title: "Digital Air Fryer",
    price: "245,000",
    category: "Appliances",
    subcategory: "Specialty",
    description:
      "A digital air fryer that cooks crispy food with little to no oil. The touchscreen has presets for fries, chicken and veggies. The basket is non-stick and pops out for easy washing.",
    inStock: true,
    rating: 4.8,
    reviewCount: 156,
    images: [
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Power: "1700 W",
      Capacity: "5.5 L",
      Controls: "Digital touchscreen",
      Care: "Non-stick basket, dishwasher safe",
    },
  },
  {
    id: "15",
    title: "Stand Mixer with Bowl",
    price: "410,000",
    category: "Appliances",
    subcategory: "Specialty",
    description:
      "A powerful stand mixer with a tilting head and a large stainless steel bowl. It comes with a whisk, dough hook and beater for any baking job. Ten speeds handle everything from light cream to heavy dough.",
    inStock: true,
    rating: 4.9,
    reviewCount: 187,
    images: [
      u("/placeholder1.jpg"),
      u("/placeholder2.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
      u("/placeholder1.jpg"),
    ],
    specs: {
      Power: "1000 W",
      Capacity: "4.5 L",
      Speeds: "10",
      Attachments: "Whisk, dough hook, beater",
    },
  },
];
