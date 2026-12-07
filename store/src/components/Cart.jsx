import {
  formatMoney,
  getSubtotal,
  getTax,
  getTotal,
  TAX_RATE,
} from "../utils/money.js";

function Cart({ cartItems, onIncrease, onDecrease, onRemove }) {
  const subtotal = getSubtotal(cartItems);
  const tax = getTax(subtotal);
  const total = getTotal(subtotal, tax);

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
                      disabled={item.quantity >= item.stock}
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

          <div className="cart-summary">
            <p>
              <span>Subtotal</span>
              <span data-testid="cart-subtotal">{formatMoney(subtotal)}</span>
            </p>
            <p>
              <span>Tax ({(TAX_RATE * 100).toFixed(2)}%)</span>
              <span data-testid="cart-tax">{formatMoney(tax)}</span>
            </p>
            <p className="cart-total">
              <span>Total</span>
              <span data-testid="cart-total">{formatMoney(total)}</span>
            </p>
          </div>
        </>
      )}
    </aside>
  );
}

export default Cart;
