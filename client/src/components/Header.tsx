import { Link, useLocation } from "wouter";

export default function Header() {
  const [location] = useLocation();
  
  return (
    <div className="headerCss">
      <Link href="/" className={location === "/" ? "active" : ""}>Home</Link>
      <Link href="/login" className={location === "/login" ? "active" : ""}>Login</Link>
      <Link href="/contact" className={location.startsWith("/contact") ? "active" : ""}>Contact</Link>
      <Link href="/products" className={location === "/products" ? "active" : ""}>Products</Link>
    </div>
  );
}
