import { Link } from "react-router-dom";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <div className="footer-container">
      <div>
        {/* back to home */}
        <Link to="/" className="footer-home-link">
          <h3 className="footer-header">KitchenBasics</h3>
        </Link>
      </div>
      <div className="footer-nav">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Shipping & Returns</a>
        <a href="#">Contact Us</a>
      </div>
      <p>&copy; 2026 KitchenBasics. Everything for the kitchen.</p>
    </div>
  );
}
