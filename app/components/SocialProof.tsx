import {
  FaTiktok,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";
import { SiShopify } from "react-icons/si";

const socialItems = [
  {
    icon: FaTiktok,
    text: "27K+ Followers",
    className: "tiktok",
  },
  {
    icon: FaFacebookF,
    text: "27K+ Followers",
    className: "facebook",
  },
  {
    icon: SiShopify,
    text: "50K+ Repeat Orders",
    className: "shopify",
  },
  {
    icon: FaInstagram,
    text: "Tiktok Viral Skincare",
    className: "instagram",
  },
];

export default function SocialProof() {
  return (
    <section className="social-proof">
      <div className="social-track">
        {[...socialItems, ...socialItems].map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="social-item" key={index}>
              <div className={`social-logo ${item.className}`}>
                <Icon />
              </div>

              <span>{item.text}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}