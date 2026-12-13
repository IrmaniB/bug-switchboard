import { formatMoney } from "../utils/money.js";
import { isBugOn } from "../bugs/bugs.js";

// One product card. "product" and "onAdd" are passed in from App.jsx (props)
function ProductCard({ product, onAdd }) {
  // 🐞 BUG: Ghost Stock pretends nothing is ever sold out
  const soldOut = isBugOn("ghost-stock") ? false : product.stock === 0;

  return (
    <article className="card" data-testid="product-card">
      <div className="card-emoji">{product.emoji}</div>
      <p className="card-category">{product.category}</p>
      <h2 className="card-name" data-testid="product-name">
        {product.name}
      </h2>
      <p className="card-description">{product.description}</p>
      <p className="card-price" data-testid="product-price">
        {formatMoney(product.price)}
      </p>
      <button
        className="card-button"
        data-testid="add-to-cart"
        disabled={soldOut}
        onClick={() => onAdd(product)}
      >
        {soldOut ? "Sold Out" : "Add to Cart"}
      </button>
    </article>
  );
}

export default ProductCard;
