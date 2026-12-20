export type Product = {
  id: string;
  category: string;
  name: string;
  description: string;
  material: string;
  made: string;
  image: string;
};

export const productCategories = ["All", "Uniform", "Carry", "Write", "Learn", "Daily", "Sport"] as const;

export const products: Product[] = [
  { id: "uniform", category: "Uniform", name: "School Uniform", description: "Shirt, trousers, skirt, tie and school clothes for boys and girls.", material: "Breathable cotton blend, soft for all day learning.", made: "Designed in SNP green and white, neat formal school style.", image: "/images/shop/product-uniform.webp" },
  { id: "sport-clothes", category: "Uniform", name: "Sport Clothes", description: "Sport shirt and shorts for physical education and play.", material: "Light dry fabric, easy move and wash.", made: "Designed for running, games and playground time.", image: "/images/shop/product-sport-clothes.webp" },
  { id: "backpack", category: "Carry", name: "Backpack", description: "Strong school backpack for books and daily learning.", material: "Thick canvas, padded straps, strong zip.", made: "Designed with big book space and front pocket.", image: "/images/shop/product-backpack.webp" },
  { id: "water-bottle", category: "Carry", name: "Water Bottle", description: "Clean water bottle for school every day.", material: "Safe BPA free plastic, leak proof cap.", made: "Designed easy hold for children, clear water level.", image: "/images/shop/product-water-bottle.webp" },
  { id: "pencils", category: "Write", name: "Pencils and Pens", description: "Pencils, pens, erasers, rulers and classroom tools.", material: "Wood pencils, smooth ink pens, soft erasers.", made: "Designed for neat writing and drawing every day.", image: "/images/shop/product-pencils.webp" },
  { id: "books", category: "Learn", name: "Books and Notebooks", description: "Exercise books, notebooks and learning materials.", material: "Thick white paper, strong cover binding.", made: "Designed with clear lines for English and Khmer writing.", image: "/images/shop/product-books.webp" },
  { id: "shoes", category: "Daily", name: "Shoes", description: "Black school shoes, ready for every school day.", material: "Soft leather look upper, rubber grip sole.", made: "Designed neat, comfortable and safe for walking.", image: "/images/shop/product-shoes.webp" },
  { id: "sport-equipment", category: "Sport", name: "Sport Equipment", description: "Balls and equipment for sport and playground time.", material: "Strong rubber and safe play materials.", made: "Designed for team games, training and fun.", image: "/images/shop/product-sport-equipment.webp" },
  { id: "ruler-set", category: "Write", name: "Ruler Set", description: "Clear rulers, triangles and protractor for maths.", material: "Clear strong plastic, easy read numbers.", made: "Designed for geometry, drawing and measurement.", image: "/images/shop/product-ruler-set.webp" },
  { id: "sharpener-eraser", category: "Write", name: "Sharpener and Eraser", description: "Pencil sharpener and clean erasers for daily writing.", material: "Strong plastic sharpener, soft rubber erasers.", made: "Designed clean, safe and easy for children.", image: "/images/shop/product-sharpener-eraser.webp" },
  { id: "calculator", category: "Learn", name: "Calculator", description: "School calculator for maths class and homework.", material: "Solar and battery power, clear large buttons.", made: "Designed simple, fast and easy to read.", image: "/images/shop/product-calculator.webp" },
  { id: "geometry-set", category: "Learn", name: "Geometry Set", description: "Compass, protractor, triangles and ruler in one case.", material: "Metal compass, clear plastic tools, hard case.", made: "Designed for maths, drawing and exam practice.", image: "/images/shop/product-geometry-set.webp" },
  { id: "lunch-box", category: "Daily", name: "Lunch Box", description: "Clean lunch box for healthy food at school.", material: "Safe food plastic, strong lock, easy wash.", made: "Designed with handle, perfect for school bag.", image: "/images/shop/product-lunch-box.webp" },
  { id: "hat", category: "Uniform", name: "School Hat", description: "Green school cap for sun, sport and outdoor time.", material: "Breathable cotton blend, adjustable strap.", made: "Designed in SNP green, neat school style.", image: "/images/shop/product-hat.webp" },
  { id: "socks", category: "Uniform", name: "School Socks", description: "White school socks, soft and clean every day.", material: "Soft cotton blend, stretch comfortable fit.", made: "Designed for uniform, sport and daily wear.", image: "/images/shop/product-socks.webp" },
  { id: "pencil-case", category: "Write", name: "Pencil Case", description: "Green pencil case with pencils and pens inside.", material: "Strong canvas, smooth zip, big space.", made: "Designed neat in school bag, easy open.", image: "/images/shop/product-pencil-case.webp" },
];
