// Search + sort logic for the product list.
import { isBugOn } from "../bugs/bugs.js";
import { formatMoney } from "./money.js";

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "name", label: "Name: A to Z" },
];

// Keeps only the products whose name matches the search (uppercase or lowercase)
export function searchProducts(products, searchText) {
  // 🐞 BUG: Picky Search forgets to ignore capital letters
  if (isBugOn("picky-search")) {
    const search = searchText.trim();
    if (search === "") return products;
    return products.filter((product) => product.name.includes(search));
  }

  const search = searchText.trim().toLowerCase();
  if (search === "") return products;
  return products.filter((product) =>
    product.name.toLowerCase().includes(search),
  );
}

// Returns a NEW sorted list (the original list stays untouched)
export function sortProducts(products, sortBy) {
  const sorted = [...products];

  // 🐞 BUG: Sorting Chaos compares prices as TEXT ("$100.00" comes before "$12.00")
  if (
    isBugOn("sorting-chaos") &&
    (sortBy === "price-low" || sortBy === "price-high")
  ) {
    sorted.sort((a, b) =>
      formatMoney(a.price).localeCompare(formatMoney(b.price)),
    );
    if (sortBy === "price-high") sorted.reverse();
    return sorted;
  }

  if (sortBy === "price-low") sorted.sort((a, b) => a.price - b.price);
  if (sortBy === "price-high") sorted.sort((a, b) => b.price - a.price);
  if (sortBy === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));

  return sorted;
}

// Search first, then sort what's left
export function getVisibleProducts(products, searchText, sortBy) {
  return sortProducts(searchProducts(products, searchText), sortBy);
}
