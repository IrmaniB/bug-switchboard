import { formatMoney } from "../utils/money.js";

function OrderConfirmation({ order, onDone }) {
  return (
    <aside className="cart confirmation" data-testid="order-confirmation">
      <p className="confirmation-emoji">🎉</p>
      <h2 className="cart-title">Order placed!</h2>
      <p>
        Thank you, <span data-testid="confirmation-name">{order.name}</span>!
      </p>
      <p className="confirmation-number" data-testid="order-number">
        {order.number}
      </p>
      <p className="muted">
        Total paid:{" "}
        <strong data-testid="confirmation-total">
          {formatMoney(order.total)}
        </strong>
      </p>
      <p className="muted">
        A receipt is on its way to{" "}
        <span data-testid="confirmation-email">{order.email}</span> 💌
      </p>
      <button
        className="card-button checkout-button"
        data-testid="keep-shopping"
        onClick={onDone}
      >
        Keep shopping
      </button>
    </aside>
  );
}

export default OrderConfirmation;
