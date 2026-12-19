export type PolicySection = {
  heading: string;
  paragraphs: string[];
};

export type Policy = {
  slug: string;
  title: string;
  summary: string; // short text shown on the home page card
  sections: PolicySection[];
};

const email = "Bui.possible@outlook.com";
const phone = "0300-6782013";

export const policies: Policy[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    summary: "How we collect, use and protect your information.",
    sections: [
      {
        heading: "Privacy Policy Changes",
        paragraphs: [
          "We may update this Privacy Policy from time to time to reflect changes in our practices or for legal and regulatory reasons. When we do, we will post the updated policy on this page.",
        ],
      },
      {
        heading: "How we collect and use your personal information",
        paragraphs: [
          "To provide our services, we collect personal information from the ways described below. What we collect depends on how you interact with us.",
          "We use this information to process orders, communicate with you, improve our website and products, and meet our legal obligations.",
        ],
      },
      {
        heading: "What personal data do we collect?",
        paragraphs: [
          "Information you give us: your name, email address, phone number, delivery address and any message you send through our contact form.",
          "Information collected automatically: basic details such as your device, browser and the pages you visit, to help us keep the site working well.",
        ],
      },
      {
        heading: "How we protect your information",
        paragraphs: [
          "We take reasonable steps to keep your information safe. We do not sell your personal information to anyone.",
        ],
      },
      {
        heading: "Contact us",
        paragraphs: [
          `If you have questions about this policy, email us at ${email} or call ${phone}.`,
        ],
      },
    ],
  },
  {
    slug: "shipping-policy",
    title: "Shipping Policy",
    summary: "Delivery areas, timelines and charges.",
    sections: [
      {
        heading: "Processing time",
        paragraphs: [
          "Orders are usually processed within 1 to 2 working days. Orders placed on weekends or public holidays are processed on the next working day.",
        ],
      },
      {
        heading: "Delivery time",
        paragraphs: [
          "Delivery usually takes 3 to 5 working days, depending on your city. Remote areas may take longer.",
        ],
      },
      {
        heading: "Shipping charges",
        paragraphs: [
          "Shipping is calculated at checkout based on your location and the weight of your order.",
        ],
      },
      {
        heading: "Tracking your order",
        paragraphs: [
          "Once your order is shipped, we will share tracking details with you by phone or email.",
        ],
      },
      {
        heading: "Contact us",
        paragraphs: [
          `For any delivery question, email ${email} or call ${phone}.`,
        ],
      },
    ],
  },
  {
    slug: "refund-and-return-policy",
    title: "Refund & Return Policy",
    summary: "What you can return and how refunds work.",
    sections: [
      {
        heading: "Returns",
        paragraphs: [
          "If your item arrives damaged, defective or incorrect, contact us within 7 days of delivery with your order number and photos of the product.",
          "For hygiene and safety reasons, opened or used skin care and hair care products cannot be returned unless they are faulty.",
        ],
      },
      {
        heading: "Refunds",
        paragraphs: [
          "Once your return is approved, we will refund the amount or send a replacement, whichever you prefer. Refunds are made through the original payment method or as agreed with you.",
        ],
      },
      {
        heading: "How to start a return",
        paragraphs: [
          `Email ${email} or call ${phone} with your order details and we will guide you through the next steps.`,
        ],
      },
    ],
  },
  {
    slug: "terms-of-service",
    title: "Terms of Service",
    summary: "Read our terms and conditions for using our website and services.",
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "By using this website and placing an order, you agree to these terms. Please read them carefully.",
        ],
      },
      {
        heading: "Products and pricing",
        paragraphs: [
          "We try to show our products and prices accurately. Prices and availability may change without notice, and we may cancel an order if a product is listed with a pricing error.",
        ],
      },
      {
        heading: "Orders and payment",
        paragraphs: [
          "An order is confirmed only after we accept it. We may refuse or cancel an order if we cannot verify the details you gave us.",
        ],
      },
      {
        heading: "Use of the website",
        paragraphs: [
          "You agree not to misuse the site, attempt to disrupt it, or use it for unlawful purposes. All content on this site belongs to Possible and may not be copied without permission.",
        ],
      },
      {
        heading: "Changes to these terms",
        paragraphs: [
          "We may update these terms from time to time. The latest version will always be on this page.",
        ],
      },
      {
        heading: "Contact us",
        paragraphs: [`Questions about these terms? Email ${email} or call ${phone}.`],
      },
    ],
  },
];