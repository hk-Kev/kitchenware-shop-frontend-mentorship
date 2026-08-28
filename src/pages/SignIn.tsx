import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/SignIn.css";

export default function SignIn() {
  const navigate = useNavigate();
  const { user, login } = useAuth();

  useEffect(() => {
    if (user) {
      if (user.role === "admin") {
        navigate("/admin/add-product");
      } else {
        navigate("/account");
      }
    }
  }, [user, navigate]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const res = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const data = await res.json();
        login(data.user, data.token);

        if (data.user.role === "admin") {
          navigate("/admin/manage-products");
        } else {
          navigate("/");
        }
      } else {
        setError("Invalid email or password.");
      }
    } catch (_err) {
      setError("Network error.");
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        {/* left side, the selling points */}
        <div className="auth-benefits">
          <h1>Welcome back to KitchenBasics.</h1>
          <p className="auth-subtext">
            Sign in to track your orders, save your wishlist and check out
            faster.
          </p>
          <ul className="auth-list">
            <li>Track your orders easily</li>
            <li>Save items to your personal wishlist</li>
            <li>Checkout securely</li>
          </ul>
        </div>

        {/* right side, the actual login form */}
        <div className="auth-form-side">
          <div className="auth-form-inner">
            <h2>Sign In</h2>
            <p className="auth-form-subtext">
              Enter your details to sign in to your account.
            </p>

            <form onSubmit={handleSubmit} className="auth-form">
              {/* email field */}
              <label className="auth-label" htmlFor="email">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                className="auth-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              {/* password field */}
              <label className="auth-label" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                className="auth-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {/* only show this if something went wrong */}
              {error && <p className="auth-error">{error}</p>}

              <button type="submit" className="auth-button">
                Sign In
              </button>
            </form>

            {/* link over to the sign up page */}
            <p className="auth-switch">
              Don't have an account? <Link to="/signup">Sign Up</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
