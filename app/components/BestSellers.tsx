import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Moisture Milk",
    price: "Rs. 2,250.00 PKR",
    image: "/products/Photoroom_20261026_191153.webp",
    payPrice: "Rs. 861.30",
    reviews: 43,
  },
  {
    id: 2,
    name: "Azelaic Acid Serum",
    price: "Rs. 2,349.00 PKR",
    image: "/products/IMG_5894.webp",
    payPrice: "Rs. 825.00",
    reviews: 24,
  },
  {
    id: 3,
    name: "Retinal Serum",
    price: "Rs. 2,299.00 PKR",
    image: "/products/IMG_5895.webp",
    payPrice: "Rs. 842.96",
    reviews: 4,
    soldOut: true,
  },
  {
    id: 4,
    name: "Niacinamide Serum",
    price: "Rs. 1,780.00 PKR",
    image: "/products/ChatGPT_Image_Aug_2_2026_at_12_38_40_AM.webp",
    payPrice: "Rs. 652.66",
    reviews: 30,
  },
  {
    id: 5,
    name: "Salicylic Acid Serum",
    price: "Rs. 1,795.00 PKR",
    image: "/products/ChatGPT_Image_Aug_2_2026_at_12_40_33_AM.webp",
    payPrice: "Rs. 825.00",
    reviews: 24,
  },
  {
    id: 6,
    name: "Calming Cleanser",
    price: "Rs. 1350.00 PKR",
    image: "/products/Photoroom_20261026_191224.webp",
    payPrice: "Rs. 861.30",
    reviews: 43,
  },
  {
    id: 7,
    name: "Sun Solution",
    price: "Rs. 1400.00 PKR",
    image: "/products/IMG-2385.webp",
    payPrice: "Rs. 861.30",
    reviews: 43,
  },
  {
    id: 8,
    name: "Sun Serum",
    price: "Rs. 1,849.00 PKR",
    image: "/products/IMG-2383.webp",
    payPrice: "Rs. 652.66",
    reviews: 30,
  },
  {
    id: 9,
    name: "Feather Light Moisturizer",
    price: "Rs. 1480.00 PKR",
    image: "/products/IMG_3375 (2).webp",
    payPrice: "Rs. 825.00",
    reviews: 24,
  },
  {
    id: 10,
    name: "Sea Dew Hair Oil",
    price: "Rs. 998.00 PKR",
    image: "/products/IMG-2990.webp",
    payPrice: "Rs. 842.96",
    reviews: 4,
  },
  {
    id: 11,
    name: "Reset Conditioner",
    price: "Rs. 2,278.00 PKR",
    image: "/products/IMG_3376.webp",
    payPrice: "Rs. 842.96",
    reviews: 4,
  },
  {
    id: 12,
    name: "Niacinamide Serum",
    price: "Rs. 1,780.00 PKR",
    image: "/products/IMG-2381.webp",
    payPrice: "Rs. 652.66",
    reviews: 30,
  },
];

export default function BestSellers() {
  return (
    <section className="best-sellers">
      <h2>Best Sellers</h2>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}