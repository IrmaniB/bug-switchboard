import { useState } from "react";
import { validateCheckout } from "../utils/validation.js";
import OrderSummary from "./OrderSummary.jsx";

function CheckoutForm({ summary, discount, onBack, onPlaceOrder }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();
    const foundErrors = validateCheckout({ name, email });
    setErrors(foundErrors);

    // Only place the order if there are NO errors
    if (Object.keys(foundErrors).length === 0) {
      onPlaceOrder({ name: name.trim(), email: email.trim() });
    }
  }

  return (
    <aside className="cart" data-testid="checkout">
      <h2 className="cart-title">Checkout 🧾</h2>

      <form className="checkout-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          className="field"
          data-testid="checkout-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && (
          <p className="field-error" data-testid="name-error">
            {errors.name}
          </p>
        )}

        <label htmlFor="email">Email</label>
        <input
          id="email"
          className="field"
          data-testid="checkout-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && (
          <p className="field-error" data-testid="email-error">
            {errors.email}
          </p>
        )}

        <OrderSummary summary={summary} discount={discount} />

        <button
          className="card-button checkout-button"
          data-testid="place-order"
          type="submit"
        >
          Place Order 💳
        </button>
        <button
          className="remove back-button"
          data-testid="back-to-cart"
          type="button"
          onClick={onBack}
        >
          ← Back to cart
        </button>
      </form>
    </aside>
  );
}

export default CheckoutForm;
