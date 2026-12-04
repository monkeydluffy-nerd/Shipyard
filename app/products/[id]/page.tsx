import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getProduct, products } from "../../data/products";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => (
    <div className="reviews-loading" role="status" aria-live="polite">
      Loading trail notes…
    </div>
  ),
});

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export const instant = false;

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product not found | ShipYard",
      description: "This product could not be found in the ShipYard collection.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.description,
  };
}

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main>
      <header className="site-header">
        <Link className="wordmark" href="/">
          <span className="wordmark__icon" aria-hidden="true">S</span>
          SHIPYARD
        </Link>
        <Link className="back-link" href="/">
          <span aria-hidden="true">←</span> Back to the collection
        </Link>
        <span className="header-note">Made for the outside</span>
      </header>

      <article className="product-detail">
        <div className="product-detail__image">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 700px) 90vw, 50vw"
            priority
          />
          {product.badge && (
            <span className="product-card__badge">{product.badge}</span>
          )}
        </div>
        <div className="product-detail__copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-detail__price">${product.price}</p>
          <p className="product-detail__description">{product.description}</p>
          <a className="button-link" href="mailto:hello@shipyard.example">
            Ask us about it <span aria-hidden="true">↗</span>
          </a>
          <p className="product-detail__footnote">
            Considered materials. Ready for wherever.
          </p>
        </div>
      </article>

      <Reviews productName={product.name} />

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
