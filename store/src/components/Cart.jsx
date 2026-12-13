import { formatMoney } from "../utils/money.js";
import OrderSummary from "./OrderSummary.jsx";
import DiscountForm from "./DiscountForm.jsx";
import { isBugOn, getMaxQuantity } from "../bugs/bugs.js";

function Cart({
  cartItems,
  summary,
  discount,
  onIncrease,
  onDecrease,
  onRemove,
  onApplyDiscount,
  onRemoveDiscount,
  onCheckout,
}) {
  return (
    <aside className="cart" data-testid="cart">
      <h2 className="cart-title">Your Cart 🛍️</h2>

      {cartItems.length === 0 ? (
        <p className="cart-empty" data-testid="cart-empty">
          Your cart is empty. Treat yourself 💅
        </p>
      ) : (
        <>
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li className="cart-item" data-testid="cart-item" key={item.id}>
                <span className="cart-item-emoji">{item.emoji}</span>
                <div className="cart-item-info">
                  <p className="cart-item-name" data-testid="cart-item-name">
                    {item.name}
                  </p>
                  <p className="cart-item-price">
                    {formatMoney(item.price)} each
                  </p>
                  <div className="qty">
                    <button
                      data-testid="qty-decrease"
                      onClick={() => onDecrease(item.id)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span data-testid="cart-item-qty">{item.quantity}</span>
                    <button
                      data-testid="qty-increase"
                      onClick={() => onIncrease(item.id)}
                      disabled={item.quantity >= getMaxQuantity(item)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-item-right">
                  <p data-testid="cart-item-total">
                    {formatMoney(item.price * item.quantity)}
                  </p>
                  <button
                    className="remove"
                    data-testid="remove-item"
                    onClick={() => onRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <DiscountForm
            appliedDiscount={discount}
            onApply={onApplyDiscount}
            onRemove={onRemoveDiscount}
          />
          <OrderSummary summary={summary} discount={discount} />

          {/* 🐞 BUG: Vanishing Button hides Checkout on small screens */}
          <button
            className={
              isBugOn("vanishing-button")
                ? "card-button checkout-button hide-on-mobile"
                : "card-button checkout-button"
            }
            data-testid="checkout-button"
            onClick={onCheckout}
          >
            Checkout →
          </button>
        </>
      )}
    </aside>
  );
}

export default Cart;
