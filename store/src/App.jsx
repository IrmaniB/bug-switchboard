import { useState, useEffect } from "react";
import products from "./data/products.js";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx";
import Toolbar from "./components/Toolbar.jsx";
import { getItemCount } from "./utils/money.js";
import { getVisibleProducts } from "./utils/catalog.js";
import { loadCart, saveCart } from "./utils/storage.js";

function App() {
  // The cart's memory. Now it starts with whatever was saved last time
  const [cartItems, setCartItems] = useState(() => loadCart());
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  // Every time the cart changes, save it
  useEffect(() => {
    saveCart(cartItems);
  }, [cartItems]);

  const visibleProducts = getVisibleProducts(products, searchText, sortBy);

  function addToCart(product) {
    const existing = cartItems.find((item) => item.id === product.id);

    if (existing) {
      if (existing.quantity >= product.stock) return;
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
        .filter((item) => item.quantity > 0),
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
