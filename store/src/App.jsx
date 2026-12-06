import products from "./data/products.js";
import ProductCard from "./components/ProductCard.jsx";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">Plum &amp; Co.</h1>
        <p className="tagline">candles, gloss + cozy little things 🖤</p>
      </header>

      <main>
        <section className="product-grid" data-testid="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
