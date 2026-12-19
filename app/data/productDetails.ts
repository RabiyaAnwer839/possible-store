export type ProductDetails = {
  description: string;
  ingredients: string;
  directions: string;
  additional: string;
  gallery?: string[]; // extra images, shown after the main one
};

const defaults: ProductDetails = {
  description: "Product description coming soon.",
  ingredients: "Ingredients list coming soon.",
  directions: "Apply as directed. Patch test before first use.",
  additional: "Please store in a cool, dry place away from direct sunlight.",
};

// Override per product id. Anything you leave out uses the default above.
const details: Record<number, Partial<ProductDetails>> = {
  6: {
    description:
      "Moisture Milk is a silky, lightweight, fast absorbing formula that hydrates the skin and helps repair the damaged skin barrier.",
    ingredients: "Oat extract, Centella Asiatica, Ceramides, Peptides.",
    directions: "Apply a small amount on clean skin, morning and night.",
    additional: "100ml / 3.38 fl oz. For normal, dry and compromised skin.",
    gallery: ["/products/IMG_3375 (1).webp"], // add more image paths here
  },
};

export function getDetails(id: number): ProductDetails {
  return { ...defaults, ...details[id] };
}

// Placeholder reviews, replace with your own real ones later
export type Review = {
  name: string;
  rating: number;
  title: string;
  text: string;
  verified?: boolean;
};

export const sampleReviews: Review[] = [
  { name: "Customer One", rating: 5, title: "Great product", text: "Really happy with this, my skin feels great.", verified: true },
  { name: "Customer Two", rating: 5, title: "Worth every penny", text: "Lightweight and absorbs fast. Buying again.", verified: true },
  { name: "Customer Three", rating: 4, title: "Good", text: "Works well, delivery was quick.", verified: true },
  { name: "Customer Four", rating: 5, title: "Love it", text: "Will definitely repurchase.", verified: false },
];