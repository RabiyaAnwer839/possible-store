import Link from "next/link";
import { slugify, type Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  const href = `/products/${slugify(product.name)}`;

  return (
    <article className="product-card">
      <div className="product-image">
        {product.soldOut && <span className="sold-out">Sold Out</span>}
        {!product.soldOut && product.badge && (
          <span className="sold-out">{product.badge}</span>
        )}

        <button className="quick-view" aria-label="Quick view">
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>

        <Link href={href} aria-label={product.name}>
          <img src={product.image} alt={product.name} />
        </Link>

        {!product.soldOut && <button className="add-cart">ADD CART</button>}
      </div>

      <div className="product-info">
        <h3>
          <Link href={href}>{product.name}</Link>
        </h3>

        <p className="product-price">
          {product.price}
          {product.oldPrice && (
            <span className="old-price-inline">{product.oldPrice}</span>
          )}
        </p>

        <div className="payment-info">
          <span className="payment-icon">P</span>
          <span>Pay Only</span>
          <strong>{product.payPrice}</strong>
          <span>Now</span>
        </div>
      </div>
    </article>
  );
}