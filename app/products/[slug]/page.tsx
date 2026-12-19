import { notFound } from "next/navigation";
import { products, slugify } from "../../data/products";
import ProductDetail from "../../components/ProductDetail";
import ProductCard from "../../components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: slugify(p.name) }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => slugify(p.name) === slug);

  if (!product) notFound();

  const related = products.filter((p) => p.id !== product.id);

  return (
    <>
      <ProductDetail product={product} />

      <section className="related">
        <p className="related-eyebrow">TOP RATED</p>
        <h2>Related Product</h2>

        <div className="related-row">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}