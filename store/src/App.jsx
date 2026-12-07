import { useState } from "react";
import products from "./data/products.js";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx";
import { getItemCount } from "./utils/money.js";

function App() {
  // The cart's memory. It starts as an empty list: []
  const [cartItems, setCartItems] = useState([]);

  function addToCart(product) {
    const existing = cartItems.find((item) => item.id === product.id);

    if (existing) {
      // Already in the cart? Add 1 more (but never more than we have in stock)
      if (existing.quantity >= product.stock) return;
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      // Not in the cart yet? Add it with a quantity of 1
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  }

  function increaseQty(id) {
    setCartItems(
      cartItems.map((item) =>
        item.id === id && item.quantity < item.stock
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  }

  function decreaseQty(id) {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0), // hits 0? remove it from the cart
    );
  }

  function removeFromCart(id) {
    setCartItems(cartItems.filter((item) => item.id !== id));
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">Plum &amp; Co.</h1>
        <p className="tagline">candles, gloss + cozy little things 🖤</p>
        <p className="cart-badge" data-testid="cart-count">
          🛒 {getItemCount(cartItems)}
        </p>
      </header>

      <div className="layout">
        <main>
          <section className="product-grid" data-testid="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
              />
            ))}
          </section>
        </main>

        <Cart
          cartItems={cartItems}
          onIncrease={increaseQty}
          onDecrease={decreaseQty}
          onRemove={removeFromCart}
        />
      </div>
    </div>
  );
}

export default App;
