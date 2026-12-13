// All the cart math lives here, in one place.
import { isBugOn } from "../bugs/bugs.js";

export const TAX_RATE = 0.0825; // 8.25% sales tax

// Rounds to the nearest cent, so 10.005 becomes 10.01
export function roundMoney(amount) {
  return Math.round(amount * 100) / 100;
}

// Turns 24 into "$24.00"
export function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

// Adds up price x quantity for every item in the cart
export function getSubtotal(cartItems) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  return roundMoney(total);
}

export function getTax(amount) {
  return roundMoney(amount * TAX_RATE);
}

export function getTotal(subtotal, tax) {
  const total = roundMoney(subtotal + tax);

  // 🐞 BUG: Penny Thief steals one cent from every total
  if (isBugOn("penny-thief")) return roundMoney(total - 0.01);

  return total;
}

// How many items total (2 candles + 1 gloss = 3)
export function getItemCount(cartItems) {
  // 🐞 BUG: Lazy Badge counts products (2 candles + 1 gloss = 2 instead of 3)
  if (isBugOn("lazy-badge")) return cartItems.length;

  return cartItems.reduce((count, item) => count + item.quantity, 0);
}

// How much the discount code takes off (never more than the subtotal)
export function getDiscountAmount(subtotal, discount) {
  if (!discount) return 0;
  const amount =
    discount.type === "percent" ? subtotal * discount.value : discount.value;
  return roundMoney(Math.min(amount, subtotal));
}

// The whole receipt in one place: subtotal → discount → tax → total
export function getOrderSummary(cartItems, discount) {
  const subtotal = getSubtotal(cartItems);
  const discountAmount = getDiscountAmount(subtotal, discount);
  const afterDiscount = roundMoney(subtotal - discountAmount);
  // 🐞 BUG: Taxman charges tax on the full price, before the discount
  const taxableAmount = isBugOn("taxman") ? subtotal : afterDiscount;
  const tax = getTax(taxableAmount); // tax should be charged AFTER the discount
  const total = getTotal(afterDiscount, tax);

  return { subtotal, discountAmount, afterDiscount, tax, total };
}
