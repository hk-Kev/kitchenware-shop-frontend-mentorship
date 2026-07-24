import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import "../styles/Navbar.css";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // grab the logged in user out of local storage, null if nobody is logged in
  const savedUser = localStorage.getItem("kitchenbasics_user");
  const user = savedUser ? JSON.parse(savedUser) : null;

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
        </div>
        <div className="nav-actions">
          {/* link to cart */}
          <Link to="/cart" id="cart-icon">
            <FontAwesomeIcon icon={faCartShopping} />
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
