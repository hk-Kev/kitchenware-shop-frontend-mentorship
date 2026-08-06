import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/SignIn.css";

const fakeUsers = [
  {
    email: "admin@kitchenbasics.com",
    password: "admin123",
    role: "admin",
  },
  {
    email: "user@kitchenbasics.com",
    password: "user123",
    role: "user",
  },
];

export default function SignIn() {
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem("kitchenbasics_user");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      // admins go straight to the panel, everyone else to their account
      if (user.role === "admin") {
        navigate("/admin/add-product");
      } else {
        navigate("/account");
      }
    }
  }, [navigate]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const found = fakeUsers.find(
      (u) => u.email === email && u.password === password,
    );

    if (found) {
      const user = { email: found.email, role: found.role };
      localStorage.setItem("kitchenbasics_user", JSON.stringify(user));
      // the redirect below is enough feedback, no alert needed
      // sending admins straight to the panel
      if (found.role === "admin") {
        navigate("/admin/add-product");
      } else {
        navigate("/");
      }
    } else {
      setError("Invalid email or password. Please try again.");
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
