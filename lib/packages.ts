import { whatsappUrl } from "./site";

export type BookingType = "classes" | "spa" | "cafe" | "events";

export type PackageGroupId = "trial" | "credits" | "unlimited" | "retreats";

export type PackageDef = {
  id: string;
  group: PackageGroupId;
  name: string;
  /** Price in AED, digits only. Single source for every price shown on the site. */
  price: string;
  line: string;
};

export type PackageGroupDef = {
  id: PackageGroupId;
  name: string;
  line: string;
};

export const PACKAGE_GROUPS: PackageGroupDef[] = [
  { id: "trial", name: "Trial", line: "Start with one class." },
  { id: "credits", name: "Credits", line: "Pay as you go, in your own time." },
  { id: "unlimited", name: "Unlimited", line: "As many classes as you like." },
  { id: "retreats", name: "Retreats", line: "Slow days, made for you." },
];

export const PACKAGES: PackageDef[] = [
  {
    id: "first-trial",
    group: "trial",
    name: "First Trial",
    price: "90",
    line: "New clients — any first workout.",
  },
  {
    id: "single",
    group: "trial",
    name: "Single Session",
    price: "150",
    line: "One class, whenever it suits.",
  },
  {
    id: "three",
    group: "trial",
    name: "3 Sessions",
    price: "299",
    line: "Three classes to find your rhythm.",
  },
  {
    id: "credits-8",
    group: "credits",
    name: "8 Credits",
    price: "899",
    line: "Eight classes to use over four weeks.",
  },
  {
    id: "credits-20",
    group: "credits",
    name: "20 Credits",
    price: "1,599",
    line: "Twenty classes to use at your pace.",
  },
  {
    id: "unlimited-1",
    group: "unlimited",
    name: "Unlimited 1 month",
    price: "1,049",
    line: "As many classes as you like for one month.",
  },
  {
    id: "unlimited-3",
    group: "unlimited",
    name: "Unlimited 3 months",
    price: "3,099",
    line: "Three months of unlimited classes.",
  },
  {
    id: "unlimited-6",
    group: "unlimited",
    name: "Unlimited 6 months",
    price: "4,999",
    line: "Six months of unlimited classes.",
  },
  {
    id: "unlimited-12",
    group: "unlimited",
    name: "Unlimited 12 months",
    price: "8,799",
    line: "A full year of unlimited classes.",
  },
  {
    id: "retreat-self-love",
    group: "retreats",
    name: "Self Love Retreat",
    price: "399",
    line: "Workout, massage and a breakfast gift.",
  },
  {
    id: "retreat-besties",
    group: "retreats",
    name: "Besties Retreat Day",
    price: "599",
    line: "A private workout for two, plus breakfast.",
  },
];

export const FIRST_TRIAL = PACKAGES[0];

export const PRIVILEE_NOTE =
  "Privilee members: one complimentary class weekly, extra class AED 60.";

export const PACKAGE_POLICY = [
  "Cancel at least 3 hours before class.",
  "No-show fee AED 40.",
  "Memberships are not refundable or transferable.",
];

export function packagesInGroup(group: PackageGroupId) {
  return PACKAGES.filter((item) => item.group === group);
}

export function getPackage(id: string) {
  return PACKAGES.find((item) => item.id === id);
}

export function priceLabel(item: PackageDef) {
  return `AED ${item.price}`;
}

export function packageOptionLabel(item: PackageDef) {
  return `${item.name} · ${priceLabel(item)}`;
}

export function packageCta(item: PackageDef) {
  if (item.group === "retreats") return "Book Retreat";
  if (item.id === FIRST_TRIAL.id) return "Book Trial";
  return "Book";
}

export function retreatBookUrl(item: PackageDef) {
  return whatsappUrl(
    `Hi In The Pink, I'd like to book the ${item.name} (${priceLabel(item)}). What dates do you have available?`,
  );
}

export const RETREATS = packagesInGroup("retreats");

export type HomePackageCard = {
  id: string;
  name: string;
  price: string;
  from: boolean;
  line: string;
  cta: string;
  href: string;
};

function homeCard(
  id: string,
  name: string,
  from: boolean,
  cta: string,
  href: string,
): HomePackageCard {
  const item = getPackage(id);
  if (!item) throw new Error(`Unknown package: ${id}`);
  return { id, name, price: item.price, from, line: item.line, cta, href };
}

export const HOME_PACKAGES: HomePackageCard[] = [
  homeCard("first-trial", "First Trial", false, "Book Trial", "/book?type=classes&package=first-trial"),
  homeCard("three", "Credits", true, "View Credits", "/classes#packages"),
  homeCard("unlimited-1", "Unlimited", true, "View Memberships", "/classes#packages"),
];
