import { whatsappUrl } from "./site";

export type MenuItem = {
  name: string;
  /** Price in AED, digits only, exactly as printed on the cafe menu. `null` = not shown on the menu, ask us. */
  price: string | null;
  /** File in /public/images/menu, or omitted for the blush initial placeholder. */
  image?: string;
};

export type MenuGroup = {
  id: string;
  name: string;
  items: MenuItem[];
};

export const MENU_GROUPS: MenuGroup[] = [
  {
    id: "coffee",
    name: "Coffee",
    items: [
      { name: "Espresso", price: "18", image: "espresso.jpg" },
      { name: "Espresso Macchiato", price: "23", image: "espresso-macchiato.jpg" },
      { name: "Cortado / Piccolo", price: "23", image: "cortado-piccolo.jpg" },
      { name: "Spanish Cortado", price: "25", image: "spanish-cortado.jpg" },
      { name: "Hot / Iced Americano", price: "19", image: "americano.jpg" },
      { name: "Flat White", price: "23", image: "flat-white.jpg" },
      { name: "Cappuccino", price: "22", image: "cappuccino.jpg" },
      { name: "Latte Hot / Iced", price: "24", image: "latte.jpg" },
      { name: "Spanish Latte", price: "30", image: "spanish-latte.jpg" },
      { name: "Salted Caramel Latte", price: "29", image: "salted-caramel-latte.jpg" },
    ],
  },
  {
    id: "matcha",
    name: "Matcha",
    items: [
      { name: "Classic Matcha", price: "25", image: "classic-matcha.jpg" },
      { name: "Matcha Infusion", price: "35", image: "matcha-infusion.jpg" },
      { name: "Coconut Cloud Matcha", price: "35", image: "coconut-cloud-matcha.jpg" },
      { name: "Earl Grey Matcha", price: "35", image: "earl-grey-matcha.jpg" },
    ],
  },
  {
    id: "signature",
    name: "Signature",
    items: [
      { name: "Coconut Cream Latte", price: "37", image: "coconut-cream-latte.jpg" },
      { name: "Miss Purple Matcha", price: "35", image: "miss-purple-matcha.jpg" },
      { name: "Matcha Bumble", price: "32", image: "matcha-bumble.jpg" },
    ],
  },
  {
    id: "cloud-drinks",
    name: "Cloud Drinks",
    items: [
      { name: "Coconut Pink Cloud", price: "36", image: "coconut-pink-cloud.jpg" },
      { name: "Pinky Up Match-a", price: "40", image: "pinky-up-match-a.jpg" },
      { name: "Coconut Berry Hibiscus Cloud", price: "30", image: "coconut-berry-hibiscus-cloud.jpg" },
    ],
  },
  {
    id: "refreshers",
    name: "Refreshers",
    items: [
      { name: "Fresh Lemonade", price: "16", image: "fresh-lemonade.jpg" },
      { name: "Creamy Lemonade", price: "40", image: "creamy-lemonade.jpg" },
      { name: "Lychee Iced Tea", price: "35", image: "lychee-iced-tea.jpg" },
      { name: "Passion Fruit Refresher", price: "35", image: "passion-fruit-refresher.jpg" },
      { name: "Pineapple Basil Iced Tea", price: "30", image: "pineapple-basil-iced-tea.jpg" },
    ],
  },
  {
    id: "smoothies-shakes",
    name: "Smoothies & Shakes",
    items: [
      { name: "Strawberry Glow Smoothie", price: "32", image: "strawberry-glow-smoothie.jpg" },
      { name: "Mix Berries Smoothie", price: "40", image: "mix-berries-smoothie.jpg" },
      { name: "Creamy Coffee Shake", price: "40", image: "creamy-coffee-shake.jpg" },
      { name: "Banana Peanut Butter & Chia", price: "35", image: "banana-peanut-butter-chia.jpg" },
      { name: "Acai Protein Shake", price: "35", image: "acai-protein-shake.jpg" },
    ],
  },
  {
    id: "hot-iced",
    name: "Hot & Iced",
    items: [
      { name: "Iced Chocolate", price: "30", image: "iced-chocolate.jpg" },
      { name: "Babyccino", price: "19", image: "babyccino.jpg" },
      { name: "Turmeric Golden Latte", price: "25", image: "turmeric-golden-latte.jpg" },
      { name: "Organic Tea", price: "18", image: "organic-tea.jpg" },
    ],
  },
  {
    id: "food",
    name: "Food",
    items: [
      { name: "Pan Fried Cottage Cheese Dumplings", price: "46" },
      { name: "Chicken Fusilli Pesto Bowl", price: "48", image: "chicken-fusilli-pesto-bowl.jpg" },
      { name: "Syrniki", price: "65", image: "syrniki.jpg" },
      { name: "Cottage Cheese Crepes", price: "49", image: "cottage-cheese-crepes.jpg" },
      { name: "Roastbeef Sandwich", price: "49", image: "roastbeef-sandwich.jpg" },
      { name: "Grilled Chicken Breast Sandwich", price: "30", image: "grilled-chicken-breast-sandwich.jpg" },
      { name: "Ham & Cheese Sandwich", price: "35", image: "ham-cheese-sandwich.jpg" },
      { name: "Salmon Sandwich", price: "49", image: "salmon-sandwich.jpg" },
      { name: "Banana Bread", price: "18", image: "banana-bread.jpg" },
      { name: "Crepes with Chicken Mushroom", price: "55", image: "crepes-chicken-mushroom.jpg" },
      { name: "Protein Pancakes with Passion Fruit", price: "45", image: "protein-pancakes-passion-fruit.jpg" },
      { name: "Signature Açaí Bowl", price: "65", image: "signature-acai-bowl.jpg" },
      { name: "Classic Açaí Bowl", price: "45", image: "classic-acai-bowl.jpg" },
      { name: "Keto Yoghurt Cup", price: "29", image: "keto-youghurt-cup.jpg" },
    ],
  },
  {
    id: "desserts",
    name: "Seasonal Desserts",
    items: [
      { name: "Souffle in Chocolate Glaze", price: "17", image: "souffle-chocolate-glaze.jpg" },
      { name: "Pistachio Souffle", price: "17", image: "pistachio-souffle.jpg" },
      { name: "Raspberry Souffle", price: "17", image: "raspberry-souffle.jpg" },
      { name: "Coconut Brownie", price: "17", image: "coconut-brownie.jpg" },
      { name: "Chocolate Brownie", price: "17", image: "chocolate-brownie.jpg" },
      { name: "Milk Chocolate Truffle", price: null, image: "milk-chocolate-truffle.jpg" },
      { name: "Dark Chocolate Truffle", price: null, image: "dark-chocolate-truffle.jpg" },
    ],
  },
  {
    id: "collagen",
    name: "Collagen",
    items: [
      { name: "Collagen Pouch 150gm", price: "70", image: "collagen-pouch-150gm.jpg" },
      { name: "Collagen Pouch 360g", price: "180", image: "collagen-pouch-360g.jpg" },
      { name: "Collagen Sachet for 1 Cup", price: "12", image: "collagen-sachet.jpg" },
    ],
  },
  {
    id: "dog-treats",
    name: "Dog Treats",
    items: [
      { name: "Cosmodog Pouch 100g", price: "28", image: "cosmodog-pouch-100g.jpg" },
      { name: "Cosmodog Tube 150g", price: "42", image: "cosmodog-tube-150g.jpg" },
    ],
  },
];

export const MENU_COUNT = MENU_GROUPS.reduce((total, group) => total + group.items.length, 0);

export function priceLabel(item: MenuItem) {
  return item.price ? `AED ${item.price}` : "Ask us";
}

export function orderUrl(item: MenuItem) {
  const price = item.price ? ` (AED ${item.price})` : "";
  return whatsappUrl(
    `Hi In The Pink, I'd like to order the ${item.name}${price} from the cafe menu.`,
  );
}
