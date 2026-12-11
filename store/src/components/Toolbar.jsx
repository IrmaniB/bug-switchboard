import { SORT_OPTIONS } from "../utils/catalog.js";

function Toolbar({
  searchText,
  onSearchChange,
  sortBy,
  onSortChange,
  resultCount,
}) {
  return (
    <div className="toolbar">
      <input
        className="search-input"
        data-testid="search-input"
        type="search"
        placeholder="Search candles, gloss, cozy stuff..."
        aria-label="Search products"
        value={searchText}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <select
        className="sort-select"
        data-testid="sort-select"
        aria-label="Sort products"
        value={sortBy}
        onChange={(event) => onSortChange(event.target.value)}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <p className="result-count" data-testid="result-count">
        {resultCount} {resultCount === 1 ? "item" : "items"}
      </p>
    </div>
  );
}

export default Toolbar;
