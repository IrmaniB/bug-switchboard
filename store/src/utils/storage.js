// Saves the cart in the browser's localStorage so it survives a refresh.
import { isBugOn } from "../bugs/bugs.js";

const CART_KEY = "plum-cart";

export function loadCart() {
  // 🐞 BUG: Amnesia Cart forgets to read what was saved
  if (isBugOn("amnesia-cart")) return [];
  try {
    const saved = localStorage.getItem(CART_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    // If anything goes wrong (blocked storage, broken data), start with an empty cart
    return [];
  }
}

export function saveCart(cartItems) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  } catch {
    // If saving fails, the store still works. The cart just won't be remembered.
  }
}
