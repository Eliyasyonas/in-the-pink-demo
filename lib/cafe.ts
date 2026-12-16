import { MENU_GROUPS, type MenuItem } from "./menu";

const MENU_BY_NAME = new Map(
  MENU_GROUPS.flatMap((group) => group.items).map((item) => [item.name, item]),
);

function menuItem(name: string) {
  const item = MENU_BY_NAME.get(name);
  if (!item) throw new Error(`Unknown menu item: ${name}`);
  return item;
}

/** The cafe favourites on the cafe page: menu image, name, price and order button. */
export const CAFE_FAVOURITES: MenuItem[] = [
  "Classic Matcha",
  "Coconut Pink Cloud",
  "Signature Açaí Bowl",
  "Banana Bread",
].map(menuItem);

/** The same favourites with a short line, used in the homepage cafe moment. */
export const CAFE_MOMENT: { item: MenuItem; line: string }[] = [
  { item: menuItem("Classic Matcha"), line: "The green heart of the menu — start here." },
  { item: menuItem("Coconut Pink Cloud"), line: "Soft, pink and made for slow afternoons." },
  { item: menuItem("Signature Açaí Bowl"), line: "The bowl to linger over after class." },
  { item: menuItem("Banana Bread"), line: "A small slice for the table." },
];
