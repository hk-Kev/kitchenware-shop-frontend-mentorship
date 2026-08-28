import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // grabbing global cart state
  const { cartItems } = useCart();

  // adding up every qty, not just the number of rows
  const totalItems = cartItems.reduce((sum, item) => sum + item.cartQty, 0);

  // grab the logged in user out of context
  const { user } = useAuth();

  return (
    <nav>
      <div className="nav-content">
        {/* logo link, back to home */}
        <Link to="/" className="logo-info">
          <img src="/logo.png" alt="Our Kithen Logo" id="logo" />
          <p>KitchenBasics</p>
        </Link>
        <div className={`nav-links ${isMenuOpen ? "open" : ""}`}>
          <Link to="/products?category=Cookware" onClick={() => setIsMenuOpen(false)}>
            Cookware
          </Link>
          <Link to="/products?category=Tableware" onClick={() => setIsMenuOpen(false)}>
            Tableware
          </Link>
          <Link to="/products?category=Appliances" onClick={() => setIsMenuOpen(false)}>
            Appliances
          </Link>
          <a href="#" onClick={() => setIsMenuOpen(false)}>
            About
          </a>
          {user && user.role === "admin" && (
            <Link to="/admin/manage-products" onClick={() => setIsMenuOpen(false)}>
              Admin Panel
            </Link>
          )}
        </div>
        <div className="nav-actions">
          {/* link to cart, with the live count next to it */}
          <Link to="/cart" id="cart-icon">
            <FontAwesomeIcon icon={faCartShopping} />
            {/* only show the bracket if there's actually something in there */}
            {totalItems > 0 && <span className="cart-count">({totalItems})</span>}
          </Link>
          {/* profile icon routing, admins to the panel, users to account, otherwise sign in */}
          <Link
            to={
              user
                ? user.role === "admin"
                  ? "/admin/add-product"
                  : "/account"
                : "/signin"
            }
            id="profile-icon"
          >
            <span className="material-symbols-outlined">person</span>
            <span className="profile-text">{user ? user.firstName : "Log in"}</span>
          </Link>
          <button
            type="button"
            className="hamburger"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
          </button>
        </div>
      </div>
    </nav>
  );
}
