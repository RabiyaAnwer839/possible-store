import Link from "next/link";
import { Search, UserRound, ShoppingBag } from "lucide-react";

export default function Navbar() {
  return (
    <>
      <div className="announcement">
        WAIT IS OVER, ENJOY MOST WAITED LAUNCHES
      </div>

      <header className="navbar">
        <button className="menu-button">☰</button>

        <Link href="/" className="logo">
          POSSIBLE
        </Link>

        <nav className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop All</Link>
          <Link href="/skin">Skin</Link>
          <Link href="/hair">Hair</Link>
          <Link href="/contact">Contact us</Link>
        </nav>

        <div className="nav-actions">
          <button aria-label="Search">
            <Search size={20} strokeWidth={1.5} />
          </button>

          <button aria-label="Account">
            <UserRound size={20} strokeWidth={1.5} />
          </button>

          <button aria-label="Cart">
            <ShoppingBag size={20} strokeWidth={1.5} />
          </button>
        </div>
      </header>
    </>
  );
}