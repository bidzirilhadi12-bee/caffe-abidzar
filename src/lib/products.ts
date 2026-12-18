export type Product = {
  id: string;
  name: string;
  description: string;
  blurb: string;
  category: "coffee" | "noncoffee" | "pastry" | "food";
  categoryLabel: string;
  price: number;
  image: string;
  badge?: string;
  notes: string[];
  featured: boolean;
  available: boolean;
};

type ProductRow = Omit<Product, "categoryLabel"> & { category_label?: string | null };

const categoryLabels: Record<Product["category"], string> = {
  coffee: "Kopi",
  noncoffee: "Non-kopi",
  pastry: "Pastry",
  food: "Makanan",
};

const localImageById: Record<string, string> = {
  "abidzar-latte": "/images/cofi.avif",
  "espresso-tonic": "/images/cofeee.avif",
  "cappuccino": "/images/kopi.avif",
  "matcha-cloud": "/images/cofi.avif",
  "hojicha-latte": "/images/cofeee.avif",
  "butter-croissant": "/images/pastry.avif",
  "almond-danish": "/images/pastry.avif",
  "sea-salt-mocha": "/images/kopi.avif",
  "crispy-chicken-burger-tower": "/images/photo-1606149059549-6042addafc5a.avif",
  "salmon-shrimp-poke-bowl": "/images/photo-1556040221-a1efce785fcc.avif",
  "signature-beef-burger": "/images/burger.avif",
  "spicy-laksa-noodle": "/images/daging.avif",
  "blueberry-banana-pancake": "/images/pastry.avif",
  "creamy-lemon-herb-salmon": "/images/daging.avif",
  "prawn-shoyu-ramen": "/images/daging.avif",
  "bbq-chicken-pineapple-pizza": "/images/burger.avif",
  "kopi-susu-abidzar": "/images/cofi.avif",
  "espresso": "/images/kopi.avif",
  "matcha-latte": "/images/cofeee.avif",
  "croissant": "/images/pastry.avif",
};

const localImageByName: Record<string, string> = {
  "abidzar latte": "/images/cofi.avif",
  "kopi susu abidzar": "/images/cofi.avif",
  "citrus espresso tonic": "/images/cofeee.avif",
  "espresso tonic": "/images/cofeee.avif",
  "velvet cappuccino": "/images/kopi.avif",
  "espresso": "/images/kopi.avif",
  "matcha cloud": "/images/cofeee.avif",
  "matcha latte": "/images/cofeee.avif",
  "toasted hojicha": "/images/cofi.avif",
  "sea salt mocha": "/images/kopi.avif",
  "butter croissant": "/images/pastry.avif",
  "croissant": "/images/pastry.avif",
  "almond danish": "/images/pastry.avif",
  "crispy chicken burger tower": "/images/photo-1606149059549-6042addafc5a.avif",
  "salmon & shrimp poke bowl": "/images/photo-1556040221-a1efce785fcc.avif",
  "signature beef burger": "/images/burger.avif",
  "blueberry banana pancake": "/images/pastry.avif",
  "creamy lemon herb salmon": "/images/daging.avif",
  "spicy laksa noodle": "/images/daging.avif",
  "prawn shoyu ramen": "/images/daging.avif",
  "bbq chicken pineapple pizza": "/images/burger.avif",
};

const localImageByCategory: Record<Product["category"], string> = {
  coffee: "/images/kopi.avif",
  noncoffee: "/images/cofeee.avif",
  pastry: "/images/pastry.avif",
  food: "/images/daging.avif",
};

export function normalizeProduct(row: ProductRow): Product {
  const { category_label, ...product } = row;
  const nameKey = product.name.toLowerCase().trim();
  const idKey = product.id.toLowerCase().trim();

  let resolvedImage = localImageByName[nameKey] || localImageById[idKey] || localImageById[product.id];

  if (!resolvedImage || resolvedImage === "/images/kopi.avif") {
    if (nameKey.includes("salmon") || nameKey.includes("lemon") || nameKey.includes("creamy")) {
      resolvedImage = "/images/daging.avif";
    } else if ((nameKey.includes("burger") && (nameKey.includes("chicken") || nameKey.includes("tower"))) || nameKey.includes("crispy")) {
      resolvedImage = "/images/photo-1606149059549-6042addafc5a.avif";
    } else if (nameKey.includes("poke") || nameKey.includes("bowl") || nameKey.includes("shrimp")) {
      resolvedImage = "/images/photo-1556040221-a1efce785fcc.avif";
    } else if (nameKey.includes("beef") || nameKey.includes("burger")) {
      resolvedImage = "/images/burger.avif";
    } else if (nameKey.includes("pancake") || nameKey.includes("blueberry")) {
      resolvedImage = "/images/pastry.avif";
    } else if (nameKey.includes("noodle") || nameKey.includes("laksa") || nameKey.includes("ramen")) {
      resolvedImage = "/images/daging.avif";
    } else if (nameKey.includes("pizza")) {
      resolvedImage = "/images/burger.avif";
    } else if (nameKey.includes("croissant") || nameKey.includes("danish")) {
      resolvedImage = "/images/pastry.avif";
    } else if (product.category === "food") {
      resolvedImage = "/images/daging.avif";
    } else if (product.category === "pastry") {
      resolvedImage = "/images/pastry.avif";
    } else if (product.category === "noncoffee") {
      resolvedImage = "/images/cofeee.avif";
    } else {
      resolvedImage = localImageByCategory[product.category] || "/images/cofi.avif";
    }
  }

  return {
    ...product,
    image: resolvedImage,
    categoryLabel: category_label?.trim() || categoryLabels[product.category],
  };
}

export const demoProducts: Product[] = [
  {
    id: "abidzar-latte",
    name: "Abidzar Latte",
    category: "coffee",
    categoryLabel: "Signature coffee",
    price: 32000,
    image: "/images/cofi.avif",
    blurb: "Espresso, gula aren, dan susu lembut.",
    description: "House blend kami dipadukan dengan gula aren lokal dan susu yang dikukus perlahan. Lembut, seimbang, dan nyaman dinikmati kapan saja.",
    notes: ["Cokelat", "Karamel", "Lembut"],
    badge: "Best seller",
    featured: true,
    available: true,
  },
  {
    id: "espresso-tonic",
    name: "Citrus Espresso Tonic",
    category: "coffee",
    categoryLabel: "Coffee",
    price: 34000,
    image: "/images/",
    blurb: "Espresso segar dengan tonic dan citrus.",
    description: "Espresso dengan karakter fruity bertemu tonic yang ringan dan citrus segar. Pilihan menyegarkan untuk siang yang cerah.",
    notes: ["Citrus", "Segar", "Fruity"],
    badge: "House pick",
    featured: true,
    available: true,
  },
  {
    id: "cappuccino",
    name: "Velvet Cappuccino",
    category: "coffee",
    categoryLabel: "Coffee",
    price: 30000,
    image: "/images/kopi.avif",
    blurb: "Double espresso dengan foam susu halus.",
    description: "Cappuccino klasik dengan espresso double shot dan microfoam lembut. Disajikan dengan keseimbangan rasa kopi dan susu.",
    notes: ["Kakao", "Toffee", "Creamy"],
    featured: true,
    available: true,
  },
  {
    id: "matcha-cloud",
    name: "Matcha Cloud",
    category: "noncoffee",
    categoryLabel: "Non-coffee",
    price: 33000,
    image: "/images/cofeee.avif",
    blurb: "Matcha pilihan dengan susu yang creamy.",
    description: "Matcha premium dengan aroma lembut dan warna hijau alami. Diracik segar dengan pilihan susu panas atau dingin.",
    notes: ["Earthy", "Lembut", "Aromatik"],
    badge: "Pilihan baru",
    featured: false,
    available: true,
  },
  {
    id: "hojicha-latte",
    name: "Toasted Hojicha",
    category: "noncoffee",
    categoryLabel: "Non-coffee",
    price: 31000,
    image: "/images/cofeee.avif",
    blurb: "Teh hojicha panggang, hangat dan menenangkan.",
    description: "Hojicha dengan aroma roasted yang khas, dipadukan dengan susu pilihan untuk rasa yang halus dan menenangkan.",
    notes: ["Roasted", "Nutty", "Mild"],
    featured: false,
    available: true,
  },
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    category: "pastry",
    categoryLabel: "Pastry",
    price: 26000,
    image: "/images/pastry.avif",
    blurb: "Pastry renyah dengan mentega pilihan.",
    description: "Croissant berlapis yang dipanggang setiap pagi. Bagian luar renyah, bagian dalam lembut, paling nikmat ditemani kopi.",
    notes: ["Butter", "Flaky", "Fresh baked"],
    badge: "Fresh baked",
    featured: false,
    available: true,
  },
  {
    id: "almond-danish",
    name: "Almond Danish",
    category: "pastry",
    categoryLabel: "Pastry",
    price: 29000,
    image: "/images/pastry.avif",
    blurb: "Danish renyah dengan almond panggang.",
    description: "Pastry berlapis dengan sentuhan almond panggang. Dibuat dalam jumlah terbatas setiap hari agar selalu tersaji segar.",
    notes: ["Almond", "Butter", "Manis"],
    featured: false,
    available: true,
  },
  {
    id: "sea-salt-mocha",
    name: "Sea Salt Mocha",
    category: "coffee",
    categoryLabel: "Coffee",
    price: 35000,
    image: "/images/kopi.avif",
    blurb: "Cokelat, espresso, dan sentuhan garam laut.",
    description: "Perpaduan espresso dan cokelat dengan sedikit sea salt untuk rasa manis yang lebih seimbang.",
    notes: ["Cokelat", "Sea salt", "Rich"],
    featured: false,
    available: true,
  },
  {
    id: "crispy-chicken-burger-tower",
    name: "Crispy Chicken Burger Tower",
    category: "food",
    categoryLabel: "Main Course",
    price: 52000,
    image: "/images/photo-1606149059549-6042addafc5a.avif",
    blurb: "Burger ayam crispy bertumpuk dengan saus mayo pedas dan kentang goreng.",
    description: "Tiga lapis ayam goreng renyah dalam roti brioche lembut dengan acar, coleslaw segar, saus pedas creamy, serta sajian kentang goreng dan potato wedges.",
    notes: ["Renyah", "Gurih", "Pedas"],
    badge: "Best seller",
    featured: false,
    available: true,
  },
  {
    id: "salmon-shrimp-poke-bowl",
    name: "Salmon & Shrimp Poke Bowl",
    category: "food",
    categoryLabel: "Rice Bowl",
    price: 58000,
    image: "/images/photo-1556040221-a1efce785fcc.avif",
    blurb: "Poke bowl segar dengan salmon, udang, alpukat, dan mangga.",
    description: "Perpaduan potongan salmon segar, udang berbumbu, alpukat, mangga manis, jagung, daun bawang, keripik ubi, dan taburan wijen panggang.",
    notes: ["Segar", "Gurih", "Ringan"],
    badge: "Healthy pick",
    featured: false,
    available: true,
  },
  {
    id: "signature-beef-burger",
    name: "Signature Beef Burger",
    category: "food",
    categoryLabel: "Main Course",
    price: 48000,
    image: "/images/burger.avif",
    blurb: "Beef burger juicy dengan selada segar, acar, dan saus BBQ spesial.",
    description: "Patty daging sapi panggang berpadu dengan saus BBQ karamel, tomat, bawang merah, selada keriting, acar, dan saus mayo garlic dalam roti brioche hangat.",
    notes: ["Smoky", "Juicy", "Savory"],
    badge: "House pick",
    featured: false,
    available: true,
  },
  {
    id: "spicy-laksa-noodle",
    name: "Spicy Laksa Noodle",
    category: "food",
    categoryLabel: "Noodle",
    price: 42000,
    image: "/images/daging.avif",
    blurb: "Mie kuah pedas gurih kaya rempah dengan taoge dan daun ketumbar.",
    description: "Hidangan mie kuah hangat bercita rasa rempah pedas dengan potongan lauk lembut, taoge segar, bawang merah iris, dan aroma daun ketumbar.",
    notes: ["Pedas", "Berempah", "Hangat"],
    badge: "",
    featured: false,
    available: true,
  },
  {
    id: "blueberry-banana-pancake",
    name: "Blueberry Banana Pancake",
    category: "pastry",
    categoryLabel: "Dessert",
    price: 35000,
    image: "/images/pastry.avif",
    blurb: "Tumpukan pancake lembut dengan blueberry, pisang, dan sirup maple.",
    description: "Empat lapis pancake keemasan yang empuk, disiram sirup maple hangat dan dilengkapi buah blueberry segar serta irisan pisang.",
    notes: ["Manis", "Lembut", "Fruity"],
    badge: "Best seller",
    featured: false,
    available: true,
  },
  {
    id: "creamy-lemon-herb-salmon",
    name: "Creamy Lemon Herb Salmon",
    category: "food",
    categoryLabel: "Main Course",
    price: 68000,
    image: "/images/daging.avif",
    blurb: "Salmon panggang dalam saus krim lemon gurih dan herbal segar.",
    description: "Fillet salmon lembut yang dimasak dalam saus krim oranye kaya rasa dengan perasan serta irisan lemon segar, lada hitam, dan taburan oregano.",
    notes: ["Creamy", "Zesty", "Premium"],
    badge: "Chef choice",
    featured: false,
    available: true,
  },
  {
    id: "prawn-shoyu-ramen",
    name: "Prawn Shoyu Ramen",
    category: "food",
    categoryLabel: "Noodle",
    price: 46000,
    image: "/images/daging.avif",
    blurb: "Ramen kuah kaldu gurih dengan udang, telur setengah matang, dan kapri.",
    description: "Mie ramen kenyal dalam kuah kaldu shoyu hangat, dilengkapi udang panggang, telur setengah matang, kacang kapri, dan taburan wijen hitam.",
    notes: ["Gurih", "Hangat", "Umami"],
    badge: "House pick",
    featured: false,
    available: true,
  },
  {
    id: "bbq-chicken-pineapple-pizza",
    name: "BBQ Chicken Pineapple Pizza",
    category: "food",
    categoryLabel: "Sharing",
    price: 65000,
    image: "/images/burger.avif",
    blurb: "Pizza tipis dengan ayam BBQ, nanas panggang, dan mozzarella leleh.",
    description: "Pizza berkerak tipis renyah dengan topping ayam suwir, potongan nanas manis, bawang merah, keju mozzarella, saus BBQ, dan daun ketumbar segar.",
    notes: ["Manis-Gurih", "Smoky", "Sharing"],
    badge: "",
    featured: false,
    available: true,
  },
];

export function formatRupiah(amount: number) {
  return "Rp " + new Intl.NumberFormat("id-ID").format(Number(amount) || 0);
}
