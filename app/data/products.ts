export type Product = {
  id: number;
  name: string;
  price: string;
  oldPrice?: string;
  image: string;
  payPrice: string;
  reviews: number;
  soldOut?: boolean;
  badge?: string;
  categories: string[];
};

export const products: Product[] = [
  { id: 1, name: "Azelaic Acid Serum", price: "Rs.2,349.00 PKR", payPrice: "Rs. 861.30", image: "/products/IMG_5894.webp", reviews: 0, categories: ["skin"] },
  { id: 2, name: "Calming Cleanser", price: "Rs.1,350.00 PKR", payPrice: "Rs. 495.00", image: "/products/Photoroom_20261026_191224.webp", reviews: 0, categories: ["skin"] },
  { id: 3, name: "Clean, Hydrate, Protect 2", price: "Rs.4,445.00 PKR", oldPrice: "Rs.4,679.00 PKR", payPrice: "Rs. 1,629.84", image: "/products/IMG_3618_3ee12fef-bffe-4908-806d-a00cdd576146.webp", reviews: 0, soldOut: true, categories: ["bundle"] },
  { id: 4, name: "Clean, Hydrate, Protect 1", price: "Rs.4,112.00 PKR", oldPrice: "Rs.4,329.00 PKR", payPrice: "Rs. 1,507.74", image: "/products/IMG_3615.avif", reviews: 0, badge: "5%", categories: ["bundle"] },

  { id: 5, name: "Feather Light Moisturizer", price: "Rs.1,480.00 PKR", payPrice: "Rs. 542.66", image: "/products/IMG_3375 (1).webp", reviews: 0, categories: ["skin"] },
  { id: 6, name: "Moisture Milk", price: "Rs.2,250.00 PKR", payPrice: "Rs. 825.00", image: "/products/Photoroom_20261026_191153.webp", reviews: 0, categories: ["skin"] },
  { id: 7, name: "Niacinamide Serum", price: "Rs.1,780.00 PKR", payPrice: "Rs. 652.66", image: "/products/ChatGPT_Image_Aug_2_2026_at_12_38_40_AM.webp", reviews: 0, categories: ["skin"] },
  { id: 8, name: "Reset Conditioner", price: "Rs.2,278.00 PKR", payPrice: "Rs. 835.26", image: "/products/IMG-2381.webp", reviews: 0, categories: ["hair"] },
  { id: 9, name: "Reset Shampoo", price: "Rs.2,124.00 PKR", payPrice: "Rs. 778.80", image: "/products/IMG_3376.webp", reviews: 0, categories: ["hair"] },
  { id: 10, name: "Retinal Serum", price: "Rs.2,299.00 PKR", payPrice: "Rs. 842.96", image: "/products/IMG_5895.webp", reviews: 0, soldOut: true, categories: ["skin"] },
  { id: 11, name: "Salicylic Acid Serum", price: "Rs.1,795.00 PKR", payPrice: "Rs. 658.16", image: "/products/ChatGPT_Image_Aug_2_2026_at_12_40_33_AM.webp", reviews: 0, categories: ["skin"] },
  { id: 12, name: "Sea Dew Hair Oil", price: "Rs.998.00 PKR", payPrice: "Rs. 365.94", image: "/products/IMG-2990.webp", reviews: 0, categories: ["hair"] },

  { id: 13, name: "Sun Serum", price: "Rs.1,849.00 PKR", payPrice: "Rs. 677.96", image: "/products/IMG-2383.webp", reviews: 0, soldOut: true, categories: ["skin"] },
  { id: 14, name: "Sun Solution", price: "Rs.1,499.00 PKR", payPrice: "Rs. 549.64", image: "/products/IMG-2385.webp", reviews: 0, categories: ["skin"] },
  { id: 15, name: "Your Hair But Better", price: "Rs.5,130.00 PKR", oldPrice: "Rs.5,400.00 PKR", payPrice: "Rs. 1,881.00", image: "/products/IMG_3623_58f5b8ef-86ce-48cd-84c3-f5d096e090ca.webp", reviews: 0, categories: ["hair"] },
];

// "Best selling" order (product ids). Anything not listed goes last.
export const bestSelling = [14, 5, 2, 13];

export function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}