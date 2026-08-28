import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/SignUp.css";

export default function SignUp() {
  // so we can bounce them to the sign in page after
  const navigate = useNavigate();
  const { user } = useAuth();

  // bouncing logged in users away from the sign up page
  useEffect(() => {
    if (user) {
      navigate("/account");
    }
  }, [user, navigate]);

  // holding the form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // runs when they submit the sign up form
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const nameParts = name.trim().split(" ");
    const firstName = nameParts[0];
    const lastName =
      nameParts.length > 1 ? nameParts.slice(1).join(" ") : undefined;

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const res = await fetch(`${apiUrl}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, password }),
      });

      if (res.ok) {
        navigate("/signin");
      } else {
        const errData = await res.json();
        // Zod validation errors come in an "issues" array, otherwise look for standard "error"
        if (errData.issues && errData.issues.length > 0) {
          setError(errData.issues[0].message);
        } else if (errData.error) {
          setError(errData.error);
        } else {
          setError("Something went wrong.");
        }
      }
    } catch (_err) {
      setError("Network error. Please try again.");
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        {/* left side, the selling points */}
        <div className="auth-benefits">
          <h1>Create an account to check out faster.</h1>
          <p className="auth-subtext">
            Join KitchenBasics to streamline your kitchenware shopping and
            access exclusive tools.
          </p>
          <ul className="auth-list">
            <li>Track your orders easily</li>
            <li>Save items to your personal wishlist</li>
            <li>Checkout securely</li>
          </ul>
        </div>

        {/* right side, the sign up form */}
        <div className="auth-form-side">
          <div className="auth-form-inner">
            <h2>Create Account</h2>
            <p className="auth-form-subtext">
              Enter your details to create a new account.
            </p>

            <form onSubmit={handleSubmit} className="auth-form">
              {/* name field */}
              <label className="auth-label" htmlFor="name">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                className="auth-input"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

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
                Sign Up
              </button>
            </form>

            {/* link back to sign in */}
            <p className="auth-switch">
              Already have an account? <Link to="/signin">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
