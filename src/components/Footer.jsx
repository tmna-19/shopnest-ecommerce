
import {
  ShoppingBag,
  Mail,
  MapPin,
  Phone,
  Globe
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <ShoppingBag size={25} />
            ShopNest.
          </Link>
          <p>
            Discover products you'll love. Shop smarter,
            live better, and enjoy every purchase.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="Social media"><Globe /></a>
            <a href="mailto:support@shopnest.com" aria-label="Email"><Mail /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <a href="#categories">Categories</a>
          <a href="#products">Shop Products</a>
          <Link to="/cart">My Cart</Link>
        </div>

        <div className="footer-links">
          <h3>Customer Care</h3>
          <a href="#">FAQs</a>
          <a href="#">Shipping Policy</a>
          <a href="#">Return Policy</a>
          <a href="#">Privacy Policy</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><Mail size={17} /> support@shopnest.com</p>
          <p><Phone size={17} /> +91 98765 43210</p>
          <p><MapPin size={17} /> India</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 ShopNest. All rights reserved.</p>
        <p>Made with care for better shopping.</p>
      </div>
    </footer>
  );
}

export default Footer;
