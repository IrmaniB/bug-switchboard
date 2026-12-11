// Search + sort logic for the product list.

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "name", label: "Name: A to Z" },
];

// Keeps only the products whose name matches the search (uppercase or lowercase)
export function searchProducts(products, searchText) {
  const search = searchText.trim().toLowerCase();
  if (search === "") return products;
  return products.filter((product) =>
    product.name.toLowerCase().includes(search),
  );
}

// Returns a NEW sorted list (the original list stays untouched)
export function sortProducts(products, sortBy) {
  const sorted = [...products];

  if (sortBy === "price-low") sorted.sort((a, b) => a.price - b.price);
  if (sortBy === "price-high") sorted.sort((a, b) => b.price - a.price);
  if (sortBy === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));

  return sorted;
}

// Search first, then sort what's left
export function getVisibleProducts(products, searchText, sortBy) {
  return sortProducts(searchProducts(products, searchText), sortBy);
}
