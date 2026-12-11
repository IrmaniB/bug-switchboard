import { useState } from "react";
import { findDiscount } from "../utils/discounts.js";

function DiscountForm({ appliedDiscount, onApply, onRemove }) {
  const [codeText, setCodeText] = useState("");
  const [message, setMessage] = useState("");

  function handleApply(event) {
    event.preventDefault(); // stops the page from refreshing
    const discount = findDiscount(codeText);

    if (!discount) {
      setMessage("❌ That code isn’t valid.");
    } else if (appliedDiscount && appliedDiscount.code === discount.code) {
      setMessage("🎟️ That code is already applied.");
    } else {
      onApply(discount);
      setMessage(`✅ ${discount.code} applied: ${discount.label}!`);
    }
    setCodeText("");
  }

  function handleRemove() {
    onRemove();
    setMessage("");
  }

  return (
    <div className="discount">
      {appliedDiscount && (
        <div className="discount-applied" data-testid="discount-applied">
          <span>
            🎟️ {appliedDiscount.code} ({appliedDiscount.label})
          </span>
          <button
            className="remove"
            data-testid="remove-discount"
            onClick={handleRemove}
          >
            Remove
          </button>
        </div>
      )}

      <form className="discount-form" onSubmit={handleApply}>
        <input
          className="discount-input"
          data-testid="discount-input"
          placeholder="Discount code"
          aria-label="Discount code"
          value={codeText}
          onChange={(event) => setCodeText(event.target.value)}
        />
        <button
          className="small-button"
          data-testid="apply-discount"
          type="submit"
        >
          Apply
        </button>
      </form>

      {message && (
        <p className="discount-message" data-testid="discount-message">
          {message}
        </p>
      )}
    </div>
  );
}

export default DiscountForm;
