// All the cart math lives here, in one place.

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

export function getTax(subtotal) {
  return roundMoney(subtotal * TAX_RATE);
}

export function getTotal(subtotal, tax) {
  return roundMoney(subtotal + tax);
}

// How many items total (2 candles + 1 gloss = 3)
export function getItemCount(cartItems) {
  return cartItems.reduce((count, item) => count + item.quantity, 0);
}
