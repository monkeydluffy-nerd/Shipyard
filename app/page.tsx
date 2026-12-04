import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "ShipYard — Thoughtful outdoor gear",
  description:
    "Shop considered outdoor gear for early starts, longer trails, and getting a little lost.",
};

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="wordmark" href="/">
          <span className="wordmark__icon" aria-hidden="true">
            S
          </span>
          SHIPYARD
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#collection">Shop all</a>
          <a href="#story">Our approach</a>
        </nav>
        <a className="header-note" href="#collection">
          Made for the outside <span aria-hidden="true">↘</span>
        </a>
      </header>

      <section className="hero" id="story">
        <p className="eyebrow">Good things, going places</p>
        <h1>Find your<br />own kind of <em>outside.</em></h1>
        <div className="hero__bottom">
          <p>Thoughtful gear for early starts, longer trails, and getting a little lost.</p>
          <a className="text-link" href="#collection">
            Explore the collection <span aria-hidden="true">↓</span>
          </a>
        </div>
        <span className="hero__mark" aria-hidden="true">S.</span>
      </section>

      <section className="collection" id="collection">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The essentials</p>
            <h2>Out there, well equipped.</h2>
          </div>
          <p className="collection-count">{products.length} good reasons to go</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <Link className="wordmark" href="/">
          <span className="wordmark__icon" aria-hidden="true">S</span>
          SHIPYARD
        </Link>
        <p>Take the scenic route.</p>
        <span>© 2026 ShipYard Supply Co.</span>
      </footer>
    </main>
  );
}
