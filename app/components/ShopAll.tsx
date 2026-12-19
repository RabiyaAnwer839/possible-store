"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ProductCard from "./ProductCard";
import { products as allProducts, bestSelling } from "../data/products";

const PER_PAGE = 12;

function toNumber(price: string) {
  return parseFloat(price.replace("PKR", "").replace("Rs.", "").replace(/,/g, ""));
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      style={{ transform: open ? "rotate(0deg)" : "rotate(180deg)", transition: "0.2s" }}
    >
      <path d="M6 15l6-6 6 6" />
    </svg>
  );
}

function GridIcon({ cols }: { cols: number }) {
  if (cols === 1) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <rect x="2" y="5" width="20" height="2" />
        <rect x="2" y="11" width="20" height="2" />
        <rect x="2" y="17" width="20" height="2" />
      </svg>
    );
  }
  const gap = 4;
  const total = 20;
  const w = (total - gap * (cols - 1)) / cols;
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      {Array.from({ length: cols }, (_, i) => (
        <rect key={i} x={2 + i * (w + gap)} y="4" width={w} height="16" />
      ))}
    </svg>
  );
}

type Props = {
  page?: number;
  category?: string; // e.g. "skin" — leave out to show everything
  eyebrow?: string;
  basePath?: string;
  defaultSort?: string;
};

export default function ShopAll({
  page = 1,
  category,
  eyebrow = "ALL CATEGORIES",
  basePath = "/shop",
  defaultSort = "az",
}: Props) {
  const router = useRouter();

  const products = category
    ? allProducts.filter((p) => p.categories.includes(category))
    : allProducts;

  const highestPrice = Math.max(...products.map((p) => toNumber(p.price)));

  const [inStock, setInStock] = useState(false);
  const [outOfStock, setOutOfStock] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState(defaultSort);
  const [cols, setCols] = useState(4);
  const [openAvail, setOpenAvail] = useState(true);
  const [openPrice, setOpenPrice] = useState(true);

  const min = minPrice === "" ? 0 : Number(minPrice);
  const max = maxPrice === "" ? highestPrice : Number(maxPrice);

  // filter
  let list = products.filter((p) => {
    const price = toNumber(p.price);

    let okStock = true;
    if (inStock && !outOfStock) okStock = !p.soldOut;
    if (outOfStock && !inStock) okStock = !!p.soldOut;

    return okStock && price >= min && price <= max;
  });

  // sort
  const rank = (id: number) => {
    const i = bestSelling.indexOf(id);
    return i === -1 ? 999 : i;
  };
  list = [...list];
  if (sort === "best") list.sort((a, b) => rank(a.id) - rank(b.id));
  if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "za") list.sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "low") list.sort((a, b) => toNumber(a.price) - toNumber(b.price));
  if (sort === "high") list.sort((a, b) => toNumber(b.price) - toNumber(a.price));

  // pagination
  const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PER_PAGE;
  const visible = list.slice(start, start + PER_PAGE);

  const pageHref = (n: number) => (n === 1 ? basePath : `${basePath}?page=${n}`);

  const resetPage = () => {
    if (page !== 1) router.push(basePath);
  };

  const change = (setter: (v: boolean) => void, value: boolean) => {
    setter(value);
    resetPage();
  };

  return (
    <main className="shop-page">
      <section className="shop-heading">
        <p>{eyebrow}</p>
        <h1>Best Skin Care &amp; Hair Care Products</h1>
      </section>

      <section className="shop-content">
        <aside className="shop-filters">
          <h3>Filter</h3>

          <div className="filter-group">
            <button type="button" className="filter-title" onClick={() => setOpenAvail(!openAvail)}>
              <span>Availability</span>
              <Chevron open={openAvail} />
            </button>

            {openAvail && (
              <div className="filter-body">
                <label>
                  <input
                    type="checkbox"
                    checked={inStock}
                    onChange={(e) => change(setInStock, e.target.checked)}
                  />
                  In stock
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={outOfStock}
                    onChange={(e) => change(setOutOfStock, e.target.checked)}
                  />
                  Out of stock
                </label>
              </div>
            )}
          </div>

          <div className="filter-group">
            <button type="button" className="filter-title" onClick={() => setOpenPrice(!openPrice)}>
              <span>Price</span>
              <Chevron open={openPrice} />
            </button>

            {openPrice && (
              <div className="filter-body">
                <p className="price-note">
                  The highest price is Rs.
                  {highestPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </p>
                <div className="price-range">
                  <span>Rs</span>
                  <input
                    type="number"
                    min={0}
                    placeholder="0"
                    value={minPrice}
                    onChange={(e) => {
                      setMinPrice(e.target.value);
                      resetPage();
                    }}
                  />
                  <input
                    type="number"
                    min={0}
                    placeholder={highestPrice.toFixed(2)}
                    value={maxPrice}
                    onChange={(e) => {
                      setMaxPrice(e.target.value);
                      resetPage();
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </aside>

        <div className="shop-products">
          <div className="shop-toolbar">
            <p>
              {list.length === 0
                ? "No products found"
                : `Showing ${start + 1}-${start + visible.length} of ${list.length} Results`}
            </p>

            <div className="grid-switch">
              {[1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-label={`${n} column${n > 1 ? "s" : ""}`}
                  className={cols === n ? "active" : ""}
                  onClick={() => setCols(n)}
                >
                  <GridIcon cols={n} />
                </button>
              ))}
            </div>

            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                resetPage();
              }}
            >
              <option value="best">Best selling</option>
              <option value="az">Alphabetically, A-Z</option>
              <option value="za">Alphabetically, Z-A</option>
              <option value="low">Price, low to high</option>
              <option value="high">Price, high to low</option>
            </select>
          </div>

          <div className={`product-grid cols-${cols}`}>
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              {currentPage > 1 && <Link href={pageHref(currentPage - 1)}>←</Link>}

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <Link key={n} href={pageHref(n)} className={n === currentPage ? "active" : ""}>
                  {n}
                </Link>
              ))}

              {currentPage < totalPages && <Link href={pageHref(currentPage + 1)}>→</Link>}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}