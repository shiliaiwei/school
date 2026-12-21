import { uniformBoysImage, uniformGirlsImage, sportClothesImage, hatImage, socksImage, tieImage, beltImage, shoesImage, sweaterImage, backpackImage, toteBagImage, waterBottleImage, lunchBoxImage, umbrellaImage, lunchBagImage, sportBottleImage, shoeBagImage, raincoatImage, pencilsImage, pencilCaseImage, rulerSetImage, sharpenerEraserImage, booksImage, calculatorImage, geometrySetImage, dictionaryImage, artSetImage, scienceKitImage, footballImage, basketballImage, badmintonImage, skippingRopeImage, storyBooksImage, globeImage, abacusImage, watercolorSetImage } from "./shopImages";

export type Product = {
  id: string;
  category: string;
  name: string;
  description: string;
  material: string;
  made: string;
  image: string;
};

export const productCategories = ["All", "Boys", "Girls", "Uniform", "Carry", "Write", "Learn", "Daily", "Sport", "Art"] as const;

export const products: Product[] = [
  { id: "uniform-boys", category: "Boys", name: "Boys School Uniform", description: "White shirt, green blazer, striped tie and dark trousers.", material: "Breathable cotton blend, soft for all day learning.", made: "Designed in SNP green, neat formal boys style.", image: uniformBoysImage },
  { id: "uniform-girls", category: "Girls", name: "Girls School Uniform", description: "White blouse, green blazer, neck scarf and pleated skirt.", material: "Breathable cotton blend, soft for all day learning.", made: "Designed in SNP green, neat formal girls style.", image: uniformGirlsImage },
  { id: "sport-clothes", category: "Sport", name: "Sport Clothes", description: "Sport shirt and shorts for physical education and play.", material: "Light dry fabric, easy move and wash.", made: "Designed for running, games and playground time.", image: sportClothesImage },
  { id: "hat", category: "Uniform", name: "School Hat", description: "Green school cap for sun, sport and outdoor time.", material: "Breathable cotton blend, adjustable strap.", made: "Designed in SNP green, neat school style.", image: hatImage },
  { id: "socks", category: "Uniform", name: "School Socks", description: "White school socks, soft and clean every day.", material: "Soft cotton blend, stretch comfortable fit.", made: "Designed for uniform, sport and daily wear.", image: socksImage },
  { id: "tie", category: "Uniform", name: "School Tie", description: "Green striped school tie, smart with SNP uniform.", material: "Smooth woven fabric, neat stripe design.", made: "Designed in SNP green for formal school days.", image: tieImage },
  { id: "belt", category: "Uniform", name: "School Belt", description: "Black school belt with strong silver buckle.", material: "Strong leather-look strap, metal buckle.", made: "Designed neat and durable for daily uniform.", image: beltImage },
  { id: "shoes", category: "Daily", name: "School Shoes", description: "Black school shoes, ready for every school day.", material: "Soft leather-look upper, rubber grip sole.", made: "Designed neat, comfortable and safe for walking.", image: shoesImage },
  { id: "sweater", category: "Uniform", name: "School Sweater", description: "Green cardigan sweater for cool classroom days.", material: "Soft warm knit, comfortable button front.", made: "Designed in SNP green to match the uniform.", image: sweaterImage },
  { id: "backpack", category: "Carry", name: "School Backpack", description: "Strong school backpack for books and daily learning.", material: "Thick canvas, padded straps, strong zip.", made: "Designed with big book space and front pocket.", image: backpackImage },
  { id: "tote-bag", category: "Carry", name: "School Tote Bag", description: "Green canvas tote for books and school things.", material: "Thick canvas, strong handles.", made: "Designed simple, light and easy to carry.", image: toteBagImage },
  { id: "water-bottle", category: "Daily", name: "Water Bottle", description: "Clean water bottle for school every day.", material: "Safe BPA-free plastic, leak-proof cap.", made: "Designed easy hold for children.", image: waterBottleImage },
  { id: "lunch-box", category: "Daily", name: "Lunch Box", description: "Clean lunch box for healthy food at school.", material: "Safe food plastic, strong lock, easy wash.", made: "Designed with handle, perfect for school bag.", image: lunchBoxImage },
  { id: "umbrella", category: "Daily", name: "School Umbrella", description: "Green umbrella for rain and sun protection.", material: "Strong waterproof fabric, curved handle.", made: "Designed easy to hold for school travel.", image: umbrellaImage },
  { id: "lunch-bag", category: "Carry", name: "Lunch Bag", description: "Insulated lunch bag to keep food fresh.", material: "Thick insulated fabric, strong zip and handle.", made: "Designed roomy for lunch box and bottle.", image: lunchBagImage },
  { id: "sport-bottle", category: "Sport", name: "Sport Bottle", description: "Sport water bottle for games and exercise.", material: "Safe light plastic, easy drink cap.", made: "Designed for sport, playground and travel.", image: sportBottleImage },
  { id: "shoe-bag", category: "Carry", name: "Drawstring Shoe Bag", description: "Green drawstring bag for shoes and sport clothes.", material: "Light strong fabric, easy pull cords.", made: "Designed simple to carry and store.", image: shoeBagImage },
  { id: "raincoat", category: "Daily", name: "School Raincoat", description: "Green raincoat for wet school days.", material: "Waterproof light fabric, easy fold.", made: "Designed to keep uniform dry in rain.", image: raincoatImage },
  { id: "pencils", category: "Write", name: "Pencils and Pens", description: "Pencils and pens for writing and drawing.", material: "Wood pencils and smooth ink pens.", made: "Designed for neat classwork every day.", image: pencilsImage },
  { id: "pencil-case", category: "Write", name: "Pencil Case", description: "Green pencil case for pens, pencils and tools.", material: "Strong canvas, smooth zip, big space.", made: "Designed neat in school bag, easy open.", image: pencilCaseImage },
  { id: "ruler-set", category: "Write", name: "Ruler Set", description: "Clear rulers, triangles and protractors for maths.", material: "Clear strong plastic, easy-read marks.", made: "Designed for geometry, drawing and measurement.", image: rulerSetImage },
  { id: "sharpener-eraser", category: "Write", name: "Sharpener and Eraser", description: "Pencil sharpener and clean erasers for daily writing.", material: "Strong plastic sharpener, soft rubber erasers.", made: "Designed clean, safe and easy for children.", image: sharpenerEraserImage },
  { id: "books", category: "Learn", name: "Books and Notebooks", description: "Exercise books and notebooks for class learning.", material: "Thick white paper, strong cover binding.", made: "Designed with clear lines for writing practice.", image: booksImage },
  { id: "calculator", category: "Learn", name: "Calculator", description: "School calculator for maths class and homework.", material: "Solar and battery power, clear large buttons.", made: "Designed simple, fast and easy to read.", image: calculatorImage },
  { id: "geometry-set", category: "Learn", name: "Geometry Set", description: "Compass and geometry tools in one strong case.", material: "Metal compass, clear tools, hard case.", made: "Designed for maths, drawing and exam practice.", image: geometrySetImage },
  { id: "dictionary", category: "Learn", name: "English Dictionary", description: "Dictionary book for English words and reading.", material: "Thick paper, strong green hard cover.", made: "Designed for vocabulary, homework and study.", image: dictionaryImage },
  { id: "art-set", category: "Art", name: "Art Colour Set", description: "Colour pencils in a strong case for art class.", material: "Bright colour pencils, hard zip case.", made: "Designed for drawing, colour and creativity.", image: artSetImage },
  { id: "science-kit", category: "Learn", name: "Science Kit", description: "Microscope and science tools for discovery.", material: "Safe school science tools and slides.", made: "Designed for experiments and curious minds.", image: scienceKitImage },
  { id: "football", category: "Sport", name: "Football", description: "Green and white football for team games.", material: "Strong stitched panels, soft touch surface.", made: "Designed for training, matches and fun.", image: footballImage },
  { id: "basketball", category: "Sport", name: "Basketball", description: "Basketball for sport and playground training.", material: "Strong textured rubber, good grip.", made: "Designed for practice, games and teamwork.", image: basketballImage },
  { id: "badminton", category: "Sport", name: "Badminton Set", description: "Badminton racket and shuttlecock for school sport.", material: "Light racket frame, strong strings.", made: "Designed easy to hold and play.", image: badmintonImage },
  { id: "skipping-rope", category: "Sport", name: "Skipping Rope", description: "Skipping rope for fitness and playground fun.", material: "Strong rope, comfortable green handles.", made: "Designed for exercise, balance and speed.", image: skippingRopeImage },
  { id: "story-books", category: "Learn", name: "Story Books", description: "Colourful story books for reading every day.", material: "Thick paper, strong colourful covers.", made: "Designed to build reading and imagination.", image: storyBooksImage },
  { id: "globe", category: "Learn", name: "World Globe", description: "Globe for geography and world learning.", material: "Clear printed map, strong stand.", made: "Designed for classroom discovery.", image: globeImage },
  { id: "abacus", category: "Learn", name: "Wooden Abacus", description: "Colour abacus for counting and early maths.", material: "Smooth wood frame, bright counting beads.", made: "Designed for hands-on number learning.", image: abacusImage },
  { id: "watercolor-set", category: "Art", name: "Watercolour Set", description: "Watercolour paints and brush for art class.", material: "Bright safe paints, strong green case.", made: "Designed for painting and creativity.", image: watercolorSetImage },
];
