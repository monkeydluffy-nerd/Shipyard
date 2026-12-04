import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div
        className="product-card__image"
        role="img"
        aria-label={product.imageAlt}
        style={{ backgroundImage: `url("${product.image}")` }}
      >
        {product.badge && (
          <span className="product-card__badge">{product.badge}</span>
        )}
        <span className="product-card__arrow" aria-hidden="true">
          ↗
        </span>
      </div>
      <div className="product-card__info">
        <div>
          <p className="product-card__category">{product.category}</p>
          <h2 className="product-card__name">{product.name}</h2>
        </div>
        <p className="product-card__price">${product.price}</p>
      </div>
    </Link>
  );
}
