import { Link } from "react-router-dom";
import "../styles/NotFound.css";

export default function NotFound() {
  return (
    <main className="notfound-page">
      <p className="notfound-code">404</p>
      <h1 className="notfound-title">Page Not Found</h1>
      <p className="notfound-message">
        The page you're looking for doesn't exist or may have been moved.
      </p>

      <Link to="/" className="notfound-btn">
        Back to Home
      </Link>
    </main>
  );
}
