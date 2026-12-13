// 🎛️ THE SWITCHBOARD
// Every bug that can be planted in the store lives in this list.
// A bug is "on" if it's flipped on in the Switchboard panel (saved in localStorage)
// OR if it's turned on with the VITE_BUGS setting.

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

export function turnOffAllBugs() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // nothing to do
  }
}
