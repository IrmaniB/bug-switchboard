import { formatMoney, TAX_RATE } from "../utils/money.js";

// The receipt lines. Used in the cart AND on the checkout form
function OrderSummary({ summary, discount }) {
  return (
    <div className="cart-summary">
      <p>
        <span>Subtotal</span>
        <span data-testid="cart-subtotal">{formatMoney(summary.subtotal)}</span>
      </p>
      {discount && (
        <p className="discount-line">
          <span>Discount ({discount.code})</span>
          <span data-testid="cart-discount">
            −{formatMoney(summary.discountAmount)}
          </span>
        </p>
      )}
      <p>
        <span>Tax ({(TAX_RATE * 100).toFixed(2)}%)</span>
        <span data-testid="cart-tax">{formatMoney(summary.tax)}</span>
      </p>
      <p className="cart-total">
        <span>Total</span>
        <span data-testid="cart-total">{formatMoney(summary.total)}</span>
      </p>
    </div>
  );
}

export default OrderSummary;
