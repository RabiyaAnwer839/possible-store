import ProductCard from "./ProductCard";
import { products, bestSelling } from "../data/products";

export default function BestSellers() {
  const items = bestSelling
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="best-sellers">
      <h2>Best Sellers</h2>

      <div className="product-grid cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}