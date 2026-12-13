// 🎛️ THE SWITCHBOARD
// Every bug we can plant in the store lives in this list.
// A bug is "on" if it's flipped on in the Switchboard panel (saved in localStorage)
// OR if it's turned on with the VITE_BUGS setting (we'll use that for automated test runs later).

export const BUGS = [
  {
    id: "penny-thief",
    emoji: "💸",
    name: "Penny Thief",
    description: "The cart total is off by one cent.",
  },
  {
    id: "picky-search",
    emoji: "🔍",
    name: "Picky Search",
    description: "Search only works if your capital letters match exactly.",
  },
  {
    id: "sorting-chaos",
    emoji: "💲",
    name: "Sorting Chaos",
    description: "Sort by price sorts like text, so $100 comes before $12.",
  },
  {
    id: "fake-email",
    emoji: "📧",
    name: "Fake Email",
    description: 'Checkout accepts any email with an @ in it, like "irmani@".',
  },
  {
    id: "double-dipper",
    emoji: "🎟️",
    name: "Double Dipper",
    description: "The same discount code can be applied twice and stacks.",
  },
  {
    id: "negative-shopper",
    emoji: "🔢",
    name: "Negative Shopper",
    description: "The minus button keeps going below zero.",
  },
  {
    id: "amnesia-cart",
    emoji: "🛒",
    name: "Amnesia Cart",
    description: "The cart forgets everything when you refresh.",
  },
  {
    id: "vanishing-button",
    emoji: "📱",
    name: "Vanishing Button",
    description: "The Checkout button disappears on small screens.",
  },
  {
    id: "taxman",
    emoji: "🧾",
    name: "Taxman",
    description: "Tax is charged on the price BEFORE the discount.",
  },
  {
    id: "ghost-stock",
    emoji: "👻",
    name: "Ghost Stock",
    description: "Sold out products can still be added to the cart.",
  },
  {
    id: "lazy-badge",
    emoji: "🛍️",
    name: "Lazy Badge",
    description: "The cart badge counts products instead of items.",
  },
  {
    id: "overstock",
    emoji: "💯",
    name: "Overstock",
    description: "You can add more of a product than we have in stock.",
  },
];

const STORAGE_KEY = "plum-bugs";

// Bugs turned on by the VITE_BUGS setting, like VITE_BUGS=penny-thief,picky-search
function getBugsFromSetting() {
  const setting = import.meta.env.VITE_BUGS ?? "";
  return setting
    .split(",")
    .map((id) => id.trim())
    .filter((id) => id !== "");
}

// Bugs flipped on in the Switchboard panel
function getBugsFromPanel() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function isLockedOn(id) {
  return getBugsFromSetting().includes(id);
}

export function isBugOn(id) {
  return isLockedOn(id) || getBugsFromPanel().includes(id);
}

export function countBugsOn() {
  return BUGS.filter((bug) => isBugOn(bug.id)).length;
}

export function setBug(id, turnOn) {
  const others = getBugsFromPanel().filter((bugId) => bugId !== id);
  const updated = turnOn ? [...others, id] : others;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // storage blocked? the switch just won't stick
  }
}

// The most of one product you can buy. Overstock removes the limit 😈
export function getMaxQuantity(product) {
  // 🐞 BUG: Overstock forgets to check how many we have
  if (isBugOn("overstock")) return Infinity;
  return product.stock;
}

export function turnOffAllBugs() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // nothing to do
  }
}
