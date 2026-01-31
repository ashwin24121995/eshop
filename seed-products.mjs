import { drizzle } from "drizzle-orm/mysql2";
import { categories, products } from "./drizzle/schema.js";

const db = drizzle(process.env.DATABASE_URL);

const categoriesData = [
  { name: "Cricket Bats", slug: "cricket-bats", description: "Premium cricket bats for professional and amateur players" },
  { name: "Cricket Balls", slug: "cricket-balls", description: "High-quality leather and synthetic cricket balls" },
  { name: "Batting Pads", slug: "batting-pads", description: "Protective batting pads for all skill levels" },
  { name: "Batting Gloves", slug: "batting-gloves", description: "Professional batting gloves with superior grip" },
  { name: "Helmets", slug: "helmets", description: "Safety helmets with face guards" },
  { name: "Cricket Shoes", slug: "cricket-shoes", description: "Spiked and rubber sole cricket shoes" },
  { name: "Jerseys", slug: "jerseys", description: "Team jerseys and cricket apparel" },
  { name: "Stumps & Bails", slug: "stumps-bails", description: "Wooden and plastic cricket stumps sets" },
  { name: "Accessories", slug: "accessories", description: "Cricket bags, caps, and other accessories" },
];

const productsData = [
  // Cricket Bats (4 products)
  {
    categoryId: 1,
    name: "GM Diamond 202 English Willow Cricket Bat",
    slug: "gm-diamond-202-bat",
    description: "Premium English willow cricket bat with excellent balance and power. Features traditional blade profile with 8-10 grains, perfect for aggressive stroke play. Hand-selected Grade 1 willow ensures superior performance and durability.",
    specifications: JSON.stringify({
      "Willow Type": "English Willow Grade 1",
      "Handle": "Cane Handle",
      "Weight": "1150-1200g",
      "Size": "Short Handle",
      "Grains": "8-10",
      "Edge": "38-40mm",
      "Spine": "65-67mm"
    }),
    price: "12999.00",
    originalPrice: "15999.00",
    stock: 15,
    images: JSON.stringify(["/products/6r6Oaru6HlJw.jpg", "/products/v1DjDOw8WpDO.jpg"]),
    sizes: JSON.stringify(["Short Handle", "Long Handle"]),
    featured: true
  },
  {
    categoryId: 1,
    name: "SG Kashmir Willow Cricket Bat",
    slug: "sg-kashmir-willow-bat",
    description: "Excellent Kashmir willow bat for club and practice matches. Durable construction with good sweet spot and balanced weight distribution. Ideal for intermediate players looking for quality at an affordable price.",
    specifications: JSON.stringify({
      "Willow Type": "Kashmir Willow Grade 2",
      "Handle": "Cane Handle",
      "Weight": "1100-1150g",
      "Size": "Short Handle",
      "Grains": "6-8",
      "Edge": "35-38mm",
      "Spine": "60-63mm"
    }),
    price: "3499.00",
    originalPrice: "4999.00",
    stock: 25,
    images: JSON.stringify(["/products/K946qDuCW2Dg.jpg"]),
    sizes: JSON.stringify(["Short Handle", "Long Handle", "Harrow"]),
    featured: false
  },
  {
    categoryId: 1,
    name: "MRF Genius Grand Edition Cricket Bat",
    slug: "mrf-genius-grand-bat",
    description: "Professional grade English willow bat used by international players. Exceptional power and control with premium finish. Features massive edges and thick spine for maximum hitting power.",
    specifications: JSON.stringify({
      "Willow Type": "English Willow Grade 1+",
      "Handle": "Premium Cane Handle",
      "Weight": "1170-1220g",
      "Size": "Short Handle",
      "Grains": "10-12",
      "Edge": "40-42mm",
      "Spine": "67-69mm"
    }),
    price: "18999.00",
    originalPrice: "24999.00",
    stock: 8,
    images: JSON.stringify(["/products/v1DjDOw8WpDO.jpg"]),
    sizes: JSON.stringify(["Short Handle", "Long Handle"]),
    featured: true
  },
  {
    categoryId: 1,
    name: "SS Ton Reserve Edition Cricket Bat",
    slug: "ss-ton-reserve-bat",
    description: "Top-quality English willow bat with massive edges and thick spine. Ideal for power hitters and aggressive batsmen. Carefully crafted for optimal balance and pick-up.",
    specifications: JSON.stringify({
      "Willow Type": "English Willow Grade 1",
      "Handle": "Oval Cane Handle",
      "Weight": "1180-1230g",
      "Size": "Short Handle",
      "Grains": "9-11",
      "Edge": "39-41mm",
      "Spine": "66-68mm"
    }),
    price: "14999.00",
    originalPrice: "19999.00",
    stock: 12,
    images: JSON.stringify(["/products/6r6Oaru6HlJw.jpg"]),
    sizes: JSON.stringify(["Short Handle", "Long Handle"]),
    featured: false
  },

  // Cricket Balls (4 products)
  {
    categoryId: 2,
    name: "SG Club Leather Cricket Ball - Red",
    slug: "sg-club-leather-ball-red",
    description: "Hand-stitched leather cricket ball for match play. Excellent seam quality and durability for 50-80 overs. Made from premium quality leather with cork core for consistent bounce and performance.",
    specifications: JSON.stringify({
      "Type": "Leather",
      "Color": "Red",
      "Weight": "155.9-163g",
      "Circumference": "22.4-22.9cm",
      "Stitching": "Hand-stitched",
      "Core": "Cork",
      "Suitable For": "Match Play"
    }),
    price: "899.00",
    originalPrice: "1299.00",
    stock: 50,
    images: JSON.stringify(["/products/GX7WCaYeAbLi.webp", "/products/77Mlj1RpNMLJ.jpeg"]),
    featured: true
  },
  {
    categoryId: 2,
    name: "Kookaburra Turf Red Cricket Ball",
    slug: "kookaburra-turf-red-ball",
    description: "Premium quality leather ball used in professional cricket. Superior seam retention and consistent bounce throughout the innings. 4-piece construction ensures durability.",
    specifications: JSON.stringify({
      "Type": "Premium Leather",
      "Color": "Red",
      "Weight": "156-163g",
      "Circumference": "22.4-22.9cm",
      "Stitching": "4-piece construction",
      "Core": "Cork and rubber",
      "Suitable For": "Professional Matches"
    }),
    price: "1499.00",
    originalPrice: "1999.00",
    stock: 30,
    images: JSON.stringify(["/products/AQkc3OEhwR9t.jpg"]),
    featured: false
  },
  {
    categoryId: 2,
    name: "MRF Pace Leather Cricket Ball",
    slug: "mrf-pace-leather-ball",
    description: "High-quality leather ball for pace bowling. Maintains shine and seam position for extended periods. Perfect for club-level matches and serious practice sessions.",
    specifications: JSON.stringify({
      "Type": "Leather",
      "Color": "Red",
      "Weight": "155-163g",
      "Circumference": "22.4-22.9cm",
      "Stitching": "Hand-stitched",
      "Core": "Cork",
      "Suitable For": "Club Matches"
    }),
    price: "799.00",
    originalPrice: "1099.00",
    stock: 40,
    images: JSON.stringify(["/products/77Mlj1RpNMLJ.jpeg"]),
    featured: false
  },
  {
    categoryId: 2,
    name: "Cosco Test Leather Cricket Ball",
    slug: "cosco-test-leather-ball",
    description: "Affordable leather cricket ball for practice and casual matches. Good durability and consistent performance. Excellent value for money for training purposes.",
    specifications: JSON.stringify({
      "Type": "Leather",
      "Color": "Red",
      "Weight": "155-163g",
      "Circumference": "22.4-22.9cm",
      "Stitching": "Machine-stitched",
      "Core": "Cork",
      "Suitable For": "Practice"
    }),
    price: "599.00",
    originalPrice: "899.00",
    stock: 60,
    images: JSON.stringify(["/products/GX7WCaYeAbLi.webp"]),
    featured: false
  },

  // Batting Pads (3 products)
  {
    categoryId: 3,
    name: "SG Club Cricket Batting Pads",
    slug: "sg-club-batting-pads",
    description: "Lightweight batting pads with excellent protection. Features high-density foam padding and comfortable straps. PU leather exterior provides durability and easy maintenance.",
    specifications: JSON.stringify({
      "Size": "Men's",
      "Weight": "850g per pair",
      "Material": "PU leather exterior",
      "Padding": "High-density foam",
      "Straps": "3 adjustable velcro straps",
      "Protection": "Knee roll and ankle protection"
    }),
    price: "2499.00",
    originalPrice: "3499.00",
    stock: 20,
    images: JSON.stringify(["/products/gFfLjFOih6w0.webp", "/products/Yn1XWwGvCMYS.jpg"]),
    sizes: JSON.stringify(["Youth", "Men's"]),
    featured: true
  },
  {
    categoryId: 3,
    name: "Kookaburra Pro Guard Batting Pads",
    slug: "kookaburra-pro-guard-pads",
    description: "Professional batting pads with superior protection and mobility. Lightweight design with reinforced knee area. Multi-layer foam provides excellent shock absorption.",
    specifications: JSON.stringify({
      "Size": "Men's",
      "Weight": "780g per pair",
      "Material": "Premium PU leather",
      "Padding": "Multi-layer foam",
      "Straps": "4 adjustable straps",
      "Protection": "Extended knee roll"
    }),
    price: "4999.00",
    originalPrice: "6999.00",
    stock: 15,
    images: JSON.stringify(["/products/Yn1XWwGvCMYS.jpg"]),
    sizes: JSON.stringify(["Youth", "Men's"]),
    featured: false
  },
  {
    categoryId: 3,
    name: "MRF Genius Elite Batting Pads",
    slug: "mrf-genius-elite-pads",
    description: "Top-tier batting pads used by professional cricketers. Maximum protection with lightweight construction. EVA foam padding ensures comfort during long innings.",
    specifications: JSON.stringify({
      "Size": "Men's",
      "Weight": "800g per pair",
      "Material": "Premium synthetic leather",
      "Padding": "EVA foam",
      "Straps": "3 velcro straps",
      "Protection": "Full leg protection"
    }),
    price: "5999.00",
    originalPrice: "7999.00",
    stock: 10,
    images: JSON.stringify(["/products/gFfLjFOih6w0.webp"]),
    sizes: JSON.stringify(["Youth", "Men's"]),
    featured: true
  },

  // Batting Gloves (3 products)
  {
    categoryId: 4,
    name: "Kookaburra Stealth Pro Batting Gloves",
    slug: "kookaburra-stealth-pro-gloves",
    description: "Premium batting gloves with superior grip and protection. Features reinforced finger protection and ventilated palm. Premium leather palm ensures excellent feel and control.",
    specifications: JSON.stringify({
      "Size": "Men's",
      "Material": "Premium leather palm",
      "Protection": "High-impact finger guards",
      "Ventilation": "Mesh inserts",
      "Closure": "Velcro wrist strap",
      "Suitable For": "Professional play"
    }),
    price: "2999.00",
    originalPrice: "3999.00",
    stock: 25,
    images: JSON.stringify(["/products/SFImA2ZL5WNf.png", "/products/NycRakdR6Omz.jpg"]),
    sizes: JSON.stringify(["Youth", "Men's"]),
    featured: true
  },
  {
    categoryId: 4,
    name: "SG RSD Prolite Batting Gloves",
    slug: "sg-rsd-prolite-gloves",
    description: "Lightweight batting gloves with excellent flexibility. Ideal for stroke players who value feel and control. Breathable fabric keeps hands cool and dry.",
    specifications: JSON.stringify({
      "Size": "Men's",
      "Material": "Synthetic leather",
      "Protection": "Fiber finger guards",
      "Ventilation": "Breathable fabric",
      "Closure": "Elastic wrist band",
      "Suitable For": "Club cricket"
    }),
    price: "1499.00",
    originalPrice: "2199.00",
    stock: 30,
    images: JSON.stringify(["/products/Qt19d0mKtewm.jpg"]),
    sizes: JSON.stringify(["Youth", "Men's"]),
    featured: false
  },
  {
    categoryId: 4,
    name: "MRF Genius Grand Batting Gloves",
    slug: "mrf-genius-grand-gloves",
    description: "Professional-grade batting gloves with maximum protection. Used by international cricketers. High-density foam padding absorbs impact effectively.",
    specifications: JSON.stringify({
      "Size": "Men's",
      "Material": "Premium leather",
      "Protection": "High-density foam",
      "Ventilation": "Mesh panels",
      "Closure": "Velcro strap",
      "Suitable For": "Professional matches"
    }),
    price: "3499.00",
    originalPrice: "4999.00",
    stock: 18,
    images: JSON.stringify(["/products/NycRakdR6Omz.jpg"]),
    sizes: JSON.stringify(["Youth", "Men's"]),
    featured: false
  },

  // Helmets (3 products)
  {
    categoryId: 5,
    name: "Moonwalkr Mind 2.0 Cricket Helmet",
    slug: "moonwalkr-mind-helmet",
    description: "Advanced cricket helmet with titanium grille and superior ventilation. Meets international safety standards. High-impact ABS shell provides maximum protection.",
    specifications: JSON.stringify({
      "Size": "Medium (62-65cm)",
      "Weight": "650g",
      "Shell": "High-impact ABS",
      "Grille": "Titanium face guard",
      "Padding": "Moisture-wicking foam",
      "Certification": "ICC approved"
    }),
    price: "3999.00",
    originalPrice: "5499.00",
    stock: 15,
    images: JSON.stringify(["/products/F3sKlC3XLg1O.jpg", "/products/Wek0nALWt5ab.jpg"]),
    sizes: JSON.stringify(["Small", "Medium", "Large"]),
    featured: true
  },
  {
    categoryId: 5,
    name: "SG Aeroshield Cricket Helmet",
    slug: "sg-aeroshield-helmet",
    description: "Lightweight helmet with excellent protection and comfort. Features adjustable sizing and removable padding. ISI marked for quality assurance.",
    specifications: JSON.stringify({
      "Size": "Medium (60-63cm)",
      "Weight": "600g",
      "Shell": "Polycarbonate",
      "Grille": "Steel face guard",
      "Padding": "EVA foam",
      "Certification": "ISI marked"
    }),
    price: "2499.00",
    originalPrice: "3499.00",
    stock: 20,
    images: JSON.stringify(["/products/xkDRMNYhEyWA.webp"]),
    sizes: JSON.stringify(["Small", "Medium", "Large"]),
    featured: false
  },
  {
    categoryId: 5,
    name: "Kookaburra Pro 600 Cricket Helmet",
    slug: "kookaburra-pro-600-helmet",
    description: "Premium cricket helmet with carbon fiber reinforcement. Maximum protection with minimal weight. Memory foam padding provides superior comfort.",
    specifications: JSON.stringify({
      "Size": "Medium (61-64cm)",
      "Weight": "620g",
      "Shell": "Carbon fiber composite",
      "Grille": "Titanium grille",
      "Padding": "Memory foam",
      "Certification": "ICC approved"
    }),
    price: "5999.00",
    originalPrice: "7999.00",
    stock: 10,
    images: JSON.stringify(["/products/Wek0nALWt5ab.jpg"]),
    sizes: JSON.stringify(["Small", "Medium", "Large"]),
    featured: true
  },

  // Cricket Shoes (3 products)
  {
    categoryId: 6,
    name: "Kookaburra KC 3.0 Spike Cricket Shoes",
    slug: "kookaburra-kc-spike-shoes",
    description: "Professional cricket shoes with metal spikes for superior grip. Lightweight and durable construction. Synthetic leather upper provides excellent support.",
    specifications: JSON.stringify({
      "Type": "Spike",
      "Upper": "Synthetic leather",
      "Sole": "Rubber with metal spikes",
      "Closure": "Lace-up",
      "Weight": "320g per shoe",
      "Suitable For": "All surfaces"
    }),
    price: "4999.00",
    originalPrice: "6999.00",
    stock: 20,
    images: JSON.stringify(["/products/50f6FVLwSWA5.jpg", "/products/U3ene6UUTu75.jpg"]),
    sizes: JSON.stringify(["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"]),
    featured: true
  },
  {
    categoryId: 6,
    name: "SG Club 6.0 Rubber Spike Shoes",
    slug: "sg-club-rubber-spike-shoes",
    description: "Comfortable cricket shoes with rubber spikes. Ideal for practice and casual matches. Mesh and synthetic upper ensures breathability.",
    specifications: JSON.stringify({
      "Type": "Rubber Spike",
      "Upper": "Mesh and synthetic",
      "Sole": "Rubber spikes",
      "Closure": "Lace-up",
      "Weight": "300g per shoe",
      "Suitable For": "Practice"
    }),
    price: "2499.00",
    originalPrice: "3499.00",
    stock: 30,
    images: JSON.stringify(["/products/U3ene6UUTu75.jpg"]),
    sizes: JSON.stringify(["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"]),
    featured: false
  },
  {
    categoryId: 6,
    name: "Puma Spike 19.1 Cricket Shoes",
    slug: "puma-spike-cricket-shoes",
    description: "High-performance cricket shoes with advanced cushioning and support. Perfect for fast bowlers. TPU sole with metal spikes provides excellent traction.",
    specifications: JSON.stringify({
      "Type": "Metal Spike",
      "Upper": "Synthetic mesh",
      "Sole": "TPU with metal spikes",
      "Closure": "Lace-up",
      "Weight": "340g per shoe",
      "Suitable For": "Fast bowling"
    }),
    price: "5499.00",
    originalPrice: "7499.00",
    stock: 15,
    images: JSON.stringify(["/products/50f6FVLwSWA5.jpg"]),
    sizes: JSON.stringify(["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"]),
    featured: false
  },

  // Jerseys (3 products)
  {
    categoryId: 7,
    name: "India ODI Cricket Jersey 2026",
    slug: "india-odi-jersey-2026",
    description: "Official replica India ODI cricket jersey. Premium quality fabric with moisture-wicking technology. Show your support for Team India with this authentic jersey.",
    specifications: JSON.stringify({
      "Team": "India",
      "Type": "ODI",
      "Material": "Polyester",
      "Features": "Moisture-wicking, breathable",
      "Fit": "Regular fit",
      "Care": "Machine washable"
    }),
    price: "1999.00",
    originalPrice: "2999.00",
    stock: 50,
    images: JSON.stringify(["/products/wFmjGy9QhV71.jpg", "/products/XLlqcqadzW4Q.jpg"]),
    sizes: JSON.stringify(["S", "M", "L", "XL", "XXL"]),
    featured: true
  },
  {
    categoryId: 7,
    name: "India T20 Cricket Jersey 2026",
    slug: "india-t20-jersey-2026",
    description: "Latest India T20 cricket jersey with modern design. Lightweight and comfortable for all-day wear. Quick-dry fabric keeps you cool and fresh.",
    specifications: JSON.stringify({
      "Team": "India",
      "Type": "T20",
      "Material": "Polyester blend",
      "Features": "Quick-dry, anti-odor",
      "Fit": "Slim fit",
      "Care": "Machine washable"
    }),
    price: "1799.00",
    originalPrice: "2699.00",
    stock: 45,
    images: JSON.stringify(["/products/pGR6eLYdkggq.png"]),
    sizes: JSON.stringify(["S", "M", "L", "XL", "XXL"]),
    featured: false
  },
  {
    categoryId: 7,
    name: "Custom Cricket Team Jersey",
    slug: "custom-cricket-jersey",
    description: "Customizable cricket jersey for teams and clubs. Add your team name, logo, and player details. Sublimation printing ensures vibrant colors that won't fade.",
    specifications: JSON.stringify({
      "Type": "Custom",
      "Material": "Premium polyester",
      "Features": "Sublimation printing",
      "Fit": "Regular fit",
      "Customization": "Team name, logo, numbers",
      "Minimum Order": "11 pieces"
    }),
    price: "1299.00",
    originalPrice: "1999.00",
    stock: 100,
    images: JSON.stringify(["/products/XLlqcqadzW4Q.jpg"]),
    sizes: JSON.stringify(["S", "M", "L", "XL", "XXL"]),
    featured: false
  },

  // Stumps & Bails (3 products)
  {
    categoryId: 8,
    name: "Wooden Cricket Stumps Set with Bails",
    slug: "wooden-stumps-set",
    description: "Professional wooden cricket stumps set. Includes 3 stumps and 2 bails made from quality hardwood. Varnished finish for durability and professional appearance.",
    specifications: JSON.stringify({
      "Material": "Hardwood",
      "Height": "28 inches (71cm)",
      "Diameter": "1.38 inches (3.5cm)",
      "Includes": "3 stumps + 2 bails",
      "Finish": "Varnished",
      "Suitable For": "Match play"
    }),
    price: "1499.00",
    originalPrice: "1999.00",
    stock: 30,
    images: JSON.stringify(["/products/ARi7YEt95eEo.webp", "/products/emUWDNfpLdcq.jpg"]),
    featured: true
  },
  {
    categoryId: 8,
    name: "Plastic Cricket Stumps Set - Blue",
    slug: "plastic-stumps-blue",
    description: "Durable plastic cricket stumps for practice and casual games. Lightweight and weather-resistant. Includes base for stability on any surface.",
    specifications: JSON.stringify({
      "Material": "High-quality plastic",
      "Height": "28 inches (71cm)",
      "Color": "Blue",
      "Includes": "3 stumps + 2 bails + base",
      "Features": "Weather-resistant",
      "Suitable For": "Practice"
    }),
    price: "799.00",
    originalPrice: "1199.00",
    stock: 40,
    images: JSON.stringify(["/products/E4NrEY9kJlAp.jpeg"]),
    featured: false
  },
  {
    categoryId: 8,
    name: "Spring Return Cricket Stumps",
    slug: "spring-return-stumps",
    description: "Innovative spring-loaded stumps that return to position after impact. Perfect for solo practice. Helps improve bowling accuracy without constant resetting.",
    specifications: JSON.stringify({
      "Material": "Plastic with spring mechanism",
      "Height": "28 inches (71cm)",
      "Features": "Self-returning",
      "Includes": "3 stumps + base",
      "Suitable For": "Solo practice"
    }),
    price: "1999.00",
    originalPrice: "2999.00",
    stock: 20,
    images: JSON.stringify(["/products/E4NrEY9kJlAp.jpeg"]),
    featured: false
  },

  // Accessories (4 products)
  {
    categoryId: 9,
    name: "Bratla Beast Cricket Kit Bag",
    slug: "bratla-beast-kit-bag",
    description: "Spacious cricket kit bag with multiple compartments. Can accommodate full cricket kit including bat, pads, and shoes. Durable wheels for easy transportation.",
    specifications: JSON.stringify({
      "Capacity": "Large (80L)",
      "Material": "Durable polyester",
      "Compartments": "6 pockets",
      "Features": "Bat sleeve, shoe compartment, wheels",
      "Dimensions": "35 x 14 x 13 inches",
      "Color": "Black/Red"
    }),
    price: "2999.00",
    originalPrice: "4499.00",
    stock: 25,
    images: JSON.stringify(["/products/EEPceb22In5C.webp", "/products/mmhhb0JEMNda.jpg"]),
    featured: true
  },
  {
    categoryId: 9,
    name: "JJ Jonex Club Cricket Kit Bag",
    slug: "jj-jonex-club-bag",
    description: "Compact cricket bag for essential gear. Ideal for practice sessions and casual matches. Padded straps ensure comfortable carrying.",
    specifications: JSON.stringify({
      "Capacity": "Medium (50L)",
      "Material": "Polyester",
      "Compartments": "4 pockets",
      "Features": "Padded straps, bat pocket",
      "Dimensions": "30 x 12 x 11 inches",
      "Color": "Black/Red"
    }),
    price: "1499.00",
    originalPrice: "2299.00",
    stock: 35,
    images: JSON.stringify(["/products/mmhhb0JEMNda.jpg"]),
    featured: false
  },
  {
    categoryId: 9,
    name: "Cricket Practice Net - 10x10 feet",
    slug: "cricket-practice-net",
    description: "Professional cricket practice net for backyard training. Durable nylon construction with reinforced edges. UV resistant for long-lasting outdoor use.",
    specifications: JSON.stringify({
      "Size": "10 x 10 feet",
      "Material": "Nylon netting",
      "Mesh Size": "1.5 inches",
      "Features": "UV resistant, reinforced edges",
      "Includes": "Net, poles, stakes",
      "Setup": "Easy assembly"
    }),
    price: "3999.00",
    originalPrice: "5999.00",
    stock: 15,
    images: JSON.stringify(["/products/EEPceb22In5C.webp"]),
    featured: false
  },
  {
    categoryId: 9,
    name: "Cricket Batting Glove Inner",
    slug: "batting-glove-inner",
    description: "Cotton inner gloves for added comfort and sweat absorption. Extends the life of batting gloves. Machine washable for easy maintenance.",
    specifications: JSON.stringify({
      "Material": "100% Cotton",
      "Size": "One size fits all",
      "Features": "Sweat absorption, washable",
      "Color": "White",
      "Pack": "1 pair"
    }),
    price: "199.00",
    originalPrice: "299.00",
    stock: 100,
    images: JSON.stringify(["/products/Qt19d0mKtewm.jpg"]),
    featured: false
  }
];

async function seed() {
  console.log("Seeding categories...");
  for (const cat of categoriesData) {
    await db.insert(categories).values(cat);
  }
  console.log("Categories seeded!");

  console.log("Seeding products...");
  for (const prod of productsData) {
    await db.insert(products).values(prod);
  }
  console.log("Products seeded!");
  console.log("Database seeding completed successfully!");
}

seed().catch(console.error);
