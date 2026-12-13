import { useState, useEffect } from "react";
import products from "./data/products.js";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx";
import Toolbar from "./components/Toolbar.jsx";
import CheckoutForm from "./components/CheckoutForm.jsx";
import OrderConfirmation from "./components/OrderConfirmation.jsx";
import { getItemCount, getOrderSummary } from "./utils/money.js";
import { getVisibleProducts } from "./utils/catalog.js";
import { loadCart, saveCart } from "./utils/storage.js";
import Switchboard from "./components/Switchboard.jsx";
import { isBugOn, getMaxQuantity } from "./bugs/bugs.js";

function App() {
  const [cartItems, setCartItems] = useState(() => loadCart());
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [discount, setDiscount] = useState(null); // the applied code, or null
  const [step, setStep] = useState("cart"); // 'cart' → 'checkout' → 'done'
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    saveCart(cartItems);
  }, [cartItems]);

  const visibleProducts = getVisibleProducts(products, searchText, sortBy);
  const summary = getOrderSummary(cartItems, discount);

  function addToCart(product) {
    const existing = cartItems.find((item) => item.id === product.id);

    if (existing) {
      if (existing.quantity >= getMaxQuantity(product)) return;
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    setStep("cart"); // adding something always shows the cart
  }

  function increaseQty(id) {
    setCartItems(
      cartItems.map((item) =>
        item.id === id && item.quantity < getMaxQuantity(item)
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  }

  function decreaseQty(id) {
    const updated = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
    );

    // 🐞 BUG: Negative Shopper forgets to remove items that hit 0
    if (isBugOn("negative-shopper")) {
      setCartItems(updated);
      return;
    }

    setCartItems(updated.filter((item) => item.quantity > 0)); // hits 0? remove it
  }

  function removeFromCart(id) {
    setCartItems(cartItems.filter((item) => item.id !== id));
  }

  function placeOrder({ name, email }) {
    setLastOrder({
      name,
      email,
      total: summary.total,
      number: `PC-${Math.floor(1000 + Math.random() * 9000)}`, // like PC-4821
    });
    setCartItems([]); // empty the cart
    setDiscount(null); // codes are one per order
    setStep("done");
  }

  // Decide what shows on the right side
  let sidePanel;
  if (step === "checkout" && cartItems.length > 0) {
    sidePanel = (
      <CheckoutForm
        summary={summary}
        discount={discount}
        onBack={() => setStep("cart")}
        onPlaceOrder={placeOrder}
      />
    );
  } else if (step === "done" && lastOrder) {
    sidePanel = (
      <OrderConfirmation order={lastOrder} onDone={() => setStep("cart")} />
    );
  } else {
    sidePanel = (
      <Cart
        cartItems={cartItems}
        summary={summary}
        discount={discount}
        onIncrease={increaseQty}
        onDecrease={decreaseQty}
        onRemove={removeFromCart}
        onApplyDiscount={setDiscount}
        onRemoveDiscount={() => setDiscount(null)}
        onCheckout={() => setStep("checkout")}
      />
    );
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
          <Toolbar
            searchText={searchText}
            onSearchChange={setSearchText}
            sortBy={sortBy}
            onSortChange={setSortBy}
            resultCount={visibleProducts.length}
          />

          {visibleProducts.length === 0 ? (
            <div className="no-results" data-testid="no-results">
              <p>No matches for “{searchText}” 🥲</p>
              <button className="card-button" onClick={() => setSearchText("")}>
                Clear search
              </button>
            </div>
          ) : (
            <section className="product-grid" data-testid="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                />
              ))}
            </section>
          )}
        </main>

        {sidePanel}
      </div>

      <Switchboard />
    </div>
  );
}

export default App;
