"use client";
import { useState } from "react";
import { Star, Share2, Minus, Plus, ChevronDown } from "lucide-react";
import type { Product } from "../data/products";
import { getDetails, sampleReviews } from "../data/productDetails";

function Stars({ value, size = 18 }: { value: number; size?: number }) {
  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          strokeWidth={1.8}
          fill={n <= Math.round(value) ? "currentColor" : "none"}
        />
      ))}
    </span>
  );
}

export default function ProductDetail({ product }: { product: Product }) {
  const details = getDetails(product.id);
  const images = [product.image, ...(details.gallery ?? [])];

  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState<string | null>("Description");
  const [copied, setCopied] = useState(false);

  const reviews = sampleReviews;
  const average = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  const count = (star: number) => reviews.filter((r) => r.rating === star).length;

  const sections = [
    { title: "Description", text: details.description },
    { title: "Ingredients", text: details.ingredients },
    { title: "Directions to use", text: details.directions },
    { title: "Additional Information", text: details.additional },
  ];

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <main className="pd-page">
      <div className="pd-top">
        {/* gallery */}
        <div className="pd-gallery">
          <div className="pd-main-image">
            <img src={images[active]} alt={product.name} />
          </div>

          {images.length > 1 && (
            <div className="pd-thumbs">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={i === active ? "active" : ""}
                  onClick={() => setActive(i)}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* info */}
        <div className="pd-info">
          <h1>{product.name}</h1>

          <div className="pd-rating">
            <Stars value={average} />
            <span>{reviews.length} reviews</span>
          </div>

          <p className="pd-price">
            <span className="pd-label">Our Price</span> {product.price}
            {product.oldPrice && (
              <span className="old-price-inline">{product.oldPrice}</span>
            )}
          </p>
          <p className="pd-shipping">Shipping calculated at checkout.</p>

          <div className="pd-paylater">
            <span className="pd-postex">PostEx PayLater</span>
            <span>
              Pay in 3 easy payments of <strong>{product.payPrice}</strong>
            </span>
          </div>

          <button type="button" className="pd-share" onClick={share}>
            <Share2 size={16} /> {copied ? "Link copied!" : "Share"}
          </button>

          <div className="pd-buy">
            <div className="pd-qty">
              <button type="button" onClick={() => setQty(Math.max(1, qty - 1))}>
                <Minus size={16} />
              </button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty(qty + 1)}>
                <Plus size={16} />
              </button>
            </div>

            <button
              type="button"
              className="pd-add"
              disabled={product.soldOut}
            >
              {product.soldOut ? "SOLD OUT" : "ADD CART"}
            </button>
          </div>

          <div className="pd-accordion">
            {sections.map((s) => (
              <div key={s.title} className="pd-acc-item">
                <button
                  type="button"
                  className="pd-acc-title"
                  onClick={() => setOpen(open === s.title ? null : s.title)}
                >
                  <span>{s.title}</span>
                  <ChevronDown
                    size={22}
                    style={{
                      transform: open === s.title ? "rotate(180deg)" : "none",
                      transition: "0.2s",
                    }}
                  />
                </button>
                {open === s.title && <p className="pd-acc-body">{s.text}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* reviews */}
      <section className="pd-reviews">
        <h2>Customer Reviews</h2>

        <div className="pd-review-summary">
          <div className="pd-avg">
            <div>
              <Stars value={average} size={20} />{" "}
              <strong>{average.toFixed(2)} out of 5</strong>
            </div>
            <p>Based on {reviews.length} reviews</p>
          </div>

          <div className="pd-bars">
            {[5, 4, 3, 2, 1].map((star) => (
              <div key={star} className="pd-bar-row">
                <Stars value={star} size={14} />
                <div className="pd-bar">
                  <div
                    style={{ width: `${(count(star) / reviews.length) * 100}%` }}
                  />
                </div>
                <span>{count(star)}</span>
              </div>
            ))}
          </div>

          <div className="pd-write">
            <button type="button">WRITE A REVIEW</button>
          </div>
        </div>

        <div className="pd-review-list">
          {reviews.map((r, i) => (
            <article key={i} className="pd-review">
              <Stars value={r.rating} size={16} />
              <p className="pd-reviewer">
                {r.name}
                {r.verified && <span className="pd-verified">Verified</span>}
              </p>
              <h4>{r.title}</h4>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}